"use client";

import { useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { trackMortgageCalculatorUse } from "@/components/Analytics";
import { estimateMortgage, pmiApplies } from "@/lib/mortgage";
import { site } from "@/lib/site";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const precise = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const grouped = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

const terms = [30, 20, 15, 10] as const;

type DownMode = "percent" | "dollar";
type TaxMode = "percent" | "dollar";
type NumberKind = "money" | "percent" | "years";

function clamp(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function round1(value: number) {
  return Math.round(value * 10) / 10;
}

/** Text shown in a field when it is not being edited. */
function formatValue(value: number, kind: NumberKind, decimals: number) {
  if (kind === "money") return grouped.format(Math.round(value));
  if (kind === "years") return String(Math.round(value));
  const factor = 10 ** decimals;
  return String(Math.round(value * factor) / factor);
}

function parseTyped(text: string, kind: NumberKind): number {
  const cleaned = kind === "percent" ? text.replace(/[^0-9.]/g, "") : text.replace(/[^0-9]/g, "");
  if (cleaned === "" || cleaned === ".") return 0;
  return Number(cleaned);
}

const countSignificant = (text: string) => (text.match(/[0-9.]/g) ?? []).length;

/**
 * A tidy text field that shows $ and thousands separators (money) or a % suffix (percent),
 * while staying easy to type in: it edits plain digits and reformats when you leave the field.
 */
function NumberField({
  id,
  label,
  value,
  kind,
  decimals = 2,
  onValue,
  disabled = false,
  suffix,
  className = "",
}: {
  id?: string;
  label: string;
  value: number;
  kind: NumberKind;
  decimals?: number;
  onValue: (next: number) => void;
  disabled?: boolean;
  suffix?: string;
  className?: string;
}) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const ref = useRef<HTMLInputElement>(null);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");
  const caretDigits = useRef<number | null>(null);
  const selectOnEdit = useRef(false);

  const shown = editing ? text : formatValue(value, kind, decimals);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el && selectOnEdit.current) {
      selectOnEdit.current = false;
      if (document.activeElement === el) el.select();
      return;
    }
    if (!el || caretDigits.current === null || document.activeElement !== el) return;
    const target = caretDigits.current;
    caretDigits.current = null;
    let seen = 0;
    let pos = el.value.length;
    if (target === 0) pos = 0;
    else {
      for (let i = 0; i < el.value.length; i += 1) {
        if (/[0-9.]/.test(el.value[i])) seen += 1;
        if (seen === target) {
          pos = i + 1;
          break;
        }
      }
    }
    el.setSelectionRange(pos, pos);
  });

  return (
    <div
      className={`flex min-h-11 items-center rounded-xl border transition-colors focus-within:border-navy focus-within:ring-2 focus-within:ring-navy/15 ${
        disabled ? "border-line bg-cream/70 opacity-60" : "border-line bg-white"
      } ${className}`}
    >
      {kind === "money" ? (
        <span aria-hidden="true" className="pl-3 text-slate">
          $
        </span>
      ) : null}
      <input
        ref={ref}
        id={inputId}
        type="text"
        inputMode={kind === "percent" ? "decimal" : "numeric"}
        autoComplete="off"
        aria-label={label}
        disabled={disabled}
        value={shown}
        className={`min-h-11 w-full min-w-0 bg-transparent py-2 font-semibold tabular-nums text-navy outline-none disabled:cursor-not-allowed ${
          kind === "money" ? "pl-1.5" : "pl-3"
        } ${kind === "percent" || suffix ? "pr-1" : "pr-3"}`}
        onFocus={() => {
          setEditing(true);
          setText(formatValue(value, kind, decimals));
          // Select the current value so typing replaces it (done after the re-render below).
          selectOnEdit.current = true;
        }}
        onChange={(event) => {
          const raw = event.target.value;
          const caret = event.target.selectionStart ?? raw.length;
          let next: string;
          if (kind === "percent") {
            // Keep digits and a single decimal point.
            next = raw.replace(/[^0-9.]/g, "");
            const dot = next.indexOf(".");
            if (dot !== -1) next = next.slice(0, dot + 1) + next.slice(dot + 1).replace(/\./g, "");
          } else {
            next = raw.replace(/[^0-9]/g, "");
            if (kind === "money" && next !== "") next = grouped.format(Number(next));
          }
          caretDigits.current = countSignificant(raw.slice(0, caret));
          setText(next);
          onValue(parseTyped(next, kind));
        }}
        onBlur={() => {
          setEditing(false);
          caretDigits.current = null;
        }}
      />
      {kind === "percent" ? (
        <span aria-hidden="true" className="pr-3 text-slate">
          %
        </span>
      ) : null}
      {suffix ? (
        <span aria-hidden="true" className="whitespace-nowrap pr-3 text-sm text-slate">
          {suffix}
        </span>
      ) : null}
    </div>
  );
}

function Slider({
  label,
  min,
  max,
  step,
  value,
  onValue,
  disabled = false,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onValue: (next: number) => void;
  disabled?: boolean;
}) {
  const bounded = Math.min(Math.max(value, min), max);
  const pct = max > min ? ((bounded - min) / (max - min)) * 100 : 0;
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={bounded}
      disabled={disabled}
      aria-label={label}
      onChange={(event) => onValue(Number(event.target.value))}
      className="mc-range block w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
      style={{
        background: `linear-gradient(to right, #1a365d 0%, #1a365d ${pct}%, #e3dbd1 ${pct}%, #e3dbd1 100%)`,
      }}
    />
  );
}

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  size = "md",
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  size?: "sm" | "md";
}) {
  return (
    <div role="group" aria-label={label} className={`inline-flex rounded-lg bg-sand/70 p-0.5 ${size === "sm" ? "" : "w-full"}`}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`rounded-md font-semibold transition-colors ${
              size === "sm" ? "min-h-8 min-w-9 px-2.5 text-xs" : "min-h-10 flex-1 px-1 text-sm sm:px-2"
            } ${active ? "bg-white text-navy shadow-sm ring-1 ring-navy/10" : "text-slate hover:text-navy"}`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function LabelRow({ htmlFor, label, hint, right }: { htmlFor?: string; label: string; hint?: string; right?: ReactNode }) {
  const text = (
    <span className="min-w-0">
      <span className="block text-sm font-semibold text-navy">{label}</span>
      {hint ? <span className="block text-xs text-slate">{hint}</span> : null}
    </span>
  );
  return (
    <div className="flex min-h-8 items-center justify-between gap-3">
      {htmlFor ? <label htmlFor={htmlFor}>{text}</label> : text}
      {right ? <span className="shrink-0">{right}</span> : null}
    </div>
  );
}

const rangeStyles = `
.mc-range { -webkit-appearance: none; appearance: none; border-radius: 9999px; height: 6px; margin-top: 12px; margin-bottom: 6px; }
.mc-range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 18px; height: 18px; border-radius: 9999px; background: #fff; border: 2px solid #1a365d; box-shadow: 0 1px 3px rgba(16,36,63,.25); cursor: pointer; }
.mc-range::-moz-range-thumb { width: 16px; height: 16px; border-radius: 9999px; background: #fff; border: 2px solid #1a365d; box-shadow: 0 1px 3px rgba(16,36,63,.25); cursor: pointer; }
.mc-range:focus-visible { outline: 3px solid #9a3e14; outline-offset: 3px; }
.mc-range:disabled::-webkit-slider-thumb { cursor: not-allowed; }
.mc-details > summary::-webkit-details-marker { display: none; }
.mc-details[open] .mc-chevron { transform: rotate(180deg); }
`;

export function MortgageCalculator() {
  const ids = useId();
  const [price, setPrice] = useState(450000);
  const [downMode, setDownMode] = useState<DownMode>("percent");
  const [downPercent, setDownPercent] = useState(20);
  const [downDollars, setDownDollars] = useState(90000);
  const [termChoice, setTermChoice] = useState<number | "custom">(30);
  const [customYears, setCustomYears] = useState(25);
  const [rate, setRate] = useState(6.5);
  const [taxMode, setTaxMode] = useState<TaxMode>("percent");
  const [taxPercent, setTaxPercent] = useState(1);
  const [taxDollars, setTaxDollars] = useState(4500);
  const [insurance, setInsurance] = useState(2400);
  const [hoa, setHoa] = useState(0);
  const [pmiRate, setPmiRate] = useState(0.6);
  const [includePmi, setIncludePmi] = useState(true);
  const [showSchedule, setShowSchedule] = useState(false);
  const usageTracked = useRef(false);

  // Count one calculator use per page view, on the first change. Only the event is sent, never the numbers.
  function markUsed() {
    if (usageTracked.current) return;
    usageTracked.current = true;
    trackMortgageCalculatorUse();
  }

  const years = termChoice === "custom" ? customYears : termChoice;
  const downPayment = downMode === "percent" ? (price * downPercent) / 100 : downDollars;
  const taxAnnual = taxMode === "percent" ? (price * taxPercent) / 100 : taxDollars;

  const result = useMemo(
    () =>
      estimateMortgage({
        price,
        downPayment,
        annualRatePercent: rate,
        years,
        taxAnnual,
        insuranceAnnual: insurance,
        hoaMonthly: hoa,
        pmiAnnualPercent: pmiRate,
        includePmi,
      }),
    [price, downPayment, rate, years, taxAnnual, insurance, hoa, pmiRate, includePmi],
  );

  const parts = [
    { name: "Principal & interest", value: result.monthlyPrincipalInterest, color: "bg-navy" },
    { name: "Property tax", value: result.monthlyTax, color: "bg-orange" },
    { name: "Homeowners insurance", value: result.monthlyInsurance, color: "bg-[#7f93ad]" },
    { name: "HOA", value: result.monthlyHoa, color: "bg-[#c4b6a6]" },
    { name: "PMI", value: result.monthlyPmi, color: "bg-orange-deep" },
  ];
  const barTotal = parts.reduce((sum, part) => sum + part.value, 0);
  const belowTwenty = pmiApplies(price, Math.min(downPayment, price));
  const downShown = Math.min(downPayment, price);
  const downPctShown = price === 0 ? 0 : round1((downShown / price) * 100);

  function setPriceValue(next: number) {
    const value = clamp(next, 0, 5000000);
    setPrice(value);
    if (downMode === "percent") setDownDollars((value * downPercent) / 100);
    else {
      const dollars = Math.min(downDollars, value);
      setDownDollars(dollars);
      setDownPercent(value === 0 ? 0 : (dollars / value) * 100);
    }
    if (taxMode === "percent") setTaxDollars((value * taxPercent) / 100);
  }

  function setDown(next: number, mode: DownMode) {
    if (mode === "percent") {
      const percent = clamp(next, 0, 100);
      setDownPercent(percent);
      setDownDollars((price * percent) / 100);
      return;
    }
    const dollars = clamp(next, 0, price);
    setDownDollars(dollars);
    setDownPercent(price === 0 ? 0 : (dollars / price) * 100);
  }

  function setTax(next: number, mode: TaxMode) {
    if (mode === "percent") {
      const percent = clamp(next, 0, 5);
      setTaxPercent(percent);
      setTaxDollars((price * percent) / 100);
      return;
    }
    const dollars = clamp(next, 0, 50000);
    setTaxDollars(dollars);
    setTaxPercent(price === 0 ? 0 : (dollars / price) * 100);
  }

  const priceId = `${ids}-price`;
  const downId = `${ids}-down`;
  const rateId = `${ids}-rate`;
  const customId = `${ids}-custom`;

  const advancedSummary = [`Tax ${money.format(taxAnnual)}/yr`, `Insurance ${money.format(insurance)}/yr`, `HOA ${money.format(hoa)}/mo`].join(" · ");

  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-line bg-white shadow-[0_18px_50px_-24px_rgba(16,36,63,0.35)]">
      <style>{rangeStyles}</style>

      {/* Tile header */}
      <div className="flex items-center gap-4 border-b border-line bg-cream/70 px-5 py-4 sm:px-7 sm:py-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="2.5" width="16" height="19" rx="2.5" />
            <path d="M8 6.5h8" />
            <path d="M8 11h.01M12 11h.01M16 11h.01M8 14.5h.01M12 14.5h.01M16 14.5h.01M8 18h.01M12 18h.01M16 18h.01" />
          </svg>
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-deep">Mortgage calculator</p>
          <p className="font-display text-xl text-navy sm:text-2xl">Estimate your monthly payment</p>
          <p className="mt-0.5 text-sm text-slate">Free, no sign-up. Nothing you enter is sent or saved.</p>
        </div>
      </div>

      {/* Mobile: compact result right under the header so the payment is always easy to see. */}
      <div className="flex items-center justify-between gap-3 bg-navy px-5 py-3.5 text-white lg:hidden" aria-hidden="true">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange">Estimated monthly payment</p>
          <p className="text-xs text-white/75">Example rate of {rate}%</p>
        </div>
        <p className="font-display text-3xl">{money.format(result.monthlyTotal)}</p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        {/* Inputs */}
        <form
          className="grid min-w-0 content-start gap-5 px-5 py-5 sm:px-7 sm:py-6"
          onSubmit={(event) => event.preventDefault()}
          onChangeCapture={markUsed}
          onClickCapture={(event) => {
            if ((event.target as HTMLElement).closest("button")) markUsed();
          }}
        >
          <div>
            <LabelRow htmlFor={priceId} label="Home price" />
            <NumberField id={priceId} className="mt-1.5" label="Home price in dollars" kind="money" value={price} onValue={setPriceValue} />
            <Slider label="Home price slider" min={100000} max={1500000} step={5000} value={price} onValue={setPriceValue} />
          </div>

          <div>
            <LabelRow
              htmlFor={downId}
              label="Down payment"
              right={
                <Segmented
                  size="sm"
                  label="Down payment unit"
                  value={downMode}
                  onChange={(mode) => setDownMode(mode)}
                  options={[
                    { value: "percent", label: "%" },
                    { value: "dollar", label: "$" },
                  ]}
                />
              }
            />
            {downMode === "percent" ? (
              <NumberField id={downId} className="mt-1.5" label="Down payment percent" kind="percent" decimals={1} value={downPercent} onValue={(n) => setDown(n, "percent")} />
            ) : (
              <NumberField id={downId} className="mt-1.5" label="Down payment in dollars" kind="money" value={downDollars} onValue={(n) => setDown(n, "dollar")} />
            )}
            {downMode === "percent" ? (
              <Slider label="Down payment percent slider" min={0} max={100} step={1} value={downPercent} onValue={(n) => setDown(n, "percent")} />
            ) : (
              <Slider label="Down payment dollar slider" min={0} max={Math.max(price, 1)} step={1000} value={Math.min(downDollars, price)} onValue={(n) => setDown(n, "dollar")} />
            )}
            <p className="mt-1 text-xs text-slate">
              {money.format(downShown)} down ({downPctShown}%) · Loan {money.format(result.loanAmount)}
            </p>
          </div>

          <fieldset className="min-w-0">
            <legend className="text-sm font-semibold text-navy">Loan term</legend>
            <div className="mt-1.5">
              <Segmented
                label="Loan term"
                value={termChoice === "custom" ? "custom" : String(termChoice)}
                onChange={(next) => setTermChoice(next === "custom" ? "custom" : Number(next))}
                options={[...terms.map((t) => ({ value: String(t), label: `${t} yr` })), { value: "custom", label: "Custom" }]}
              />
            </div>
            {termChoice === "custom" ? (
              <div className="mt-2 flex items-center gap-3">
                <label htmlFor={customId} className="text-sm text-slate">
                  Years
                </label>
                <NumberField id={customId} className="w-32" label="Custom loan term in years" kind="years" value={customYears} suffix="years" onValue={(n) => setCustomYears(clamp(n, 1, 40))} />
              </div>
            ) : null}
          </fieldset>

          <div>
            <LabelRow htmlFor={rateId} label="Interest rate" hint="Example rate you can change. Not a live quote from a lender." />
            <NumberField id={rateId} className="mt-1.5" label="Example interest rate percent" kind="percent" decimals={3} value={rate} onValue={(n) => setRate(clamp(n, 0, 20))} />
            <Slider label="Example interest rate slider" min={0} max={12} step={0.05} value={rate} onValue={setRate} />
          </div>

          <details className="mc-details min-w-0 rounded-2xl border border-line bg-cream/50">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3">
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-navy">Taxes, insurance &amp; HOA</span>
                <span className="block text-xs text-slate">{advancedSummary}</span>
              </span>
              <svg className="mc-chevron h-5 w-5 shrink-0 text-navy transition-transform" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 7.5l5 5 5-5" />
              </svg>
            </summary>
            <div className="grid gap-5 border-t border-line px-4 pb-5 pt-4">
              <div>
                <LabelRow
                  label="Property tax"
                  hint="Per year. Starts at about 1%, a Central Florida estimate."
                  right={
                    <Segmented
                      size="sm"
                      label="Property tax unit"
                      value={taxMode}
                      onChange={(mode) => setTaxMode(mode)}
                      options={[
                        { value: "percent", label: "%" },
                        { value: "dollar", label: "$" },
                      ]}
                    />
                  }
                />
                {taxMode === "percent" ? (
                  <>
                    <NumberField className="mt-1.5" label="Property tax percent per year" kind="percent" decimals={2} value={taxPercent} suffix="/ yr" onValue={(n) => setTax(n, "percent")} />
                    <Slider label="Property tax percent slider" min={0} max={3} step={0.05} value={taxPercent} onValue={(n) => setTax(n, "percent")} />
                    <p className="mt-1 text-xs text-slate">{money.format(taxAnnual)} per year</p>
                  </>
                ) : (
                  <>
                    <NumberField className="mt-1.5" label="Property tax dollars per year" kind="money" value={taxDollars} suffix="/ yr" onValue={(n) => setTax(n, "dollar")} />
                    <Slider label="Property tax dollar slider" min={0} max={20000} step={100} value={taxDollars} onValue={(n) => setTax(n, "dollar")} />
                  </>
                )}
              </div>

              <div>
                <LabelRow label="Homeowners insurance" hint="Per year. An example for Florida, not a quote." />
                <NumberField className="mt-1.5" label="Homeowners insurance dollars per year" kind="money" value={insurance} suffix="/ yr" onValue={(n) => setInsurance(clamp(n, 0, 50000))} />
                <Slider label="Homeowners insurance slider" min={0} max={12000} step={100} value={insurance} onValue={setInsurance} />
              </div>

              <div>
                <LabelRow label="HOA dues" hint="Per month. Leave at $0 if there is no association." />
                <NumberField className="mt-1.5" label="HOA dues dollars per month" kind="money" value={hoa} suffix="/ mo" onValue={(n) => setHoa(clamp(n, 0, 2000))} />
                <Slider label="HOA dues slider" min={0} max={800} step={10} value={hoa} onValue={setHoa} />
              </div>

              <div>
                <LabelRow
                  label="Mortgage insurance (PMI)"
                  hint={
                    belowTwenty
                      ? "Estimated when the down payment is under 20%. Starts at 0.6% of the loan per year."
                      : "No PMI in this estimate because the down payment is 20% or more."
                  }
                />
                <div className="mt-1.5 flex items-center gap-3">
                  <label className="flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-navy">
                    <input type="checkbox" className="h-4 w-4 accent-navy" checked={includePmi} onChange={(event) => setIncludePmi(event.target.checked)} />
                    Include PMI
                  </label>
                  <NumberField
                    className="min-w-0 flex-1"
                    label="PMI annual percent of the loan"
                    kind="percent"
                    decimals={2}
                    value={pmiRate}
                    suffix="/ yr"
                    disabled={!includePmi || !belowTwenty}
                    onValue={(n) => setPmiRate(clamp(n, 0, 3))}
                  />
                </div>
                <Slider label="PMI rate slider" min={0} max={1.5} step={0.05} value={pmiRate} disabled={!includePmi || !belowTwenty} onValue={setPmiRate} />
              </div>
            </div>
          </details>
        </form>

        {/* Results */}
        <div className="flex min-w-0 flex-col border-t border-line bg-[#fbf9f6] lg:border-l lg:border-t-0">
          <div className="hidden bg-navy px-7 py-6 text-white lg:block">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">Estimated monthly payment</p>
            <p className="mt-2 font-display text-5xl" aria-live="polite">
              {money.format(result.monthlyTotal)}
              <span className="ml-1 font-sans text-base text-white/70">/mo</span>
            </p>
            <p className="mt-2 text-sm text-white/80">Principal, interest, tax, insurance, HOA, and PMI at the example rate of {rate}%.</p>
          </div>
          <p className="sr-only lg:hidden" aria-live="polite">
            Estimated monthly payment {money.format(result.monthlyTotal)} at the example rate of {rate}%.
          </p>

          <div className="px-5 pt-5 sm:px-7">
            <p className="text-sm font-semibold text-navy lg:hidden">
              Monthly breakdown <span className="font-normal text-slate">at the example rate of {rate}%</span>
            </p>
            <p className="hidden text-sm font-semibold text-navy lg:block">Monthly breakdown</p>
            <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-sand" aria-hidden="true">
              {parts.map((part) =>
                part.value > 0 && barTotal > 0 ? <span key={part.name} className={part.color} style={{ width: `${(part.value / barTotal) * 100}%` }} /> : null,
              )}
            </div>
            <ul className="mt-3 divide-y divide-line/70">
              {parts.map((part) => (
                <li key={part.name} className="flex items-center justify-between gap-3 py-2 text-sm text-slate">
                  <span className="inline-flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${part.color}`} aria-hidden="true" />
                    {part.name}
                  </span>
                  <span className="font-semibold tabular-nums text-navy">{precise.format(part.value)}</span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-3 py-2 text-sm font-semibold text-navy">
                <span>Total per month</span>
                <span className="tabular-nums">{precise.format(result.monthlyTotal)}</span>
              </li>
            </ul>
          </div>

          <div className="px-5 pt-4 sm:px-7">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border border-line bg-white px-4 py-3.5">
              <div>
                <dt className="text-xs text-slate">Loan amount</dt>
                <dd className="font-display text-xl text-navy">{money.format(result.loanAmount)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate">Total interest</dt>
                <dd className="font-display text-xl text-navy">{money.format(result.totalInterest)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate">Total of all payments</dt>
                <dd className="font-display text-xl text-navy">{money.format(result.totalOfPayments)}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate">Payoff year</dt>
                <dd className="font-display text-xl text-navy">{result.payoffYear}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-slate">Payoff year assumes the first payment is this month. PMI, when it applies, is counted for the full term.</p>
            <button
              type="button"
              className="mt-1 inline-flex min-h-10 items-center text-sm font-semibold text-navy underline decoration-orange underline-offset-4"
              aria-expanded={showSchedule}
              onClick={() => setShowSchedule((open) => !open)}
            >
              {showSchedule ? "Hide annual schedule" : "Show annual schedule"}
            </button>
            {showSchedule && result.schedule.length > 0 ? (
              <div className="mt-2 max-h-72 overflow-auto rounded-xl border border-line bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <caption className="sr-only">Annual amortization schedule</caption>
                  <thead className="sticky top-0 bg-white text-navy">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Year</th>
                      <th className="px-3 py-2 text-right font-semibold">Principal</th>
                      <th className="px-3 py-2 text-right font-semibold">Interest</th>
                      <th className="px-3 py-2 text-right font-semibold">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.schedule.map((row) => (
                      <tr key={row.year} className="border-t border-line text-slate">
                        <td className="px-3 py-1.5">{row.year}</td>
                        <td className="px-3 py-1.5 text-right tabular-nums">{money.format(row.principal)}</td>
                        <td className="px-3 py-1.5 text-right tabular-nums">{money.format(row.interest)}</td>
                        <td className="px-3 py-1.5 text-right tabular-nums">{money.format(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>

          <div className="mt-4 border-t border-line bg-[#fff8f3] px-5 py-4 sm:px-7 lg:mt-auto">
            <p className="text-sm font-semibold text-navy">This is an estimate</p>
            <p className="mt-1 text-xs leading-relaxed text-slate">
              These numbers are for illustration only. They are not a loan offer or a quoted rate. Actual rates, taxes, insurance, HOA dues, and mortgage insurance depend on the lender, the property, and your credit. Confirm them before you make an offer.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <Link href="/contact" className="inline-flex min-h-9 items-center font-semibold text-navy underline decoration-orange underline-offset-4">
                Contact Sanjeev
              </Link>
              <a href={site.phoneTel} className="inline-flex min-h-9 items-center font-semibold text-navy underline decoration-orange underline-offset-4">
                Call {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-9 items-center text-navy underline decoration-line underline-offset-4 hover:decoration-orange">
                Email
              </a>
              <a href={site.searchUrl} rel="noopener" className="inline-flex min-h-9 items-center text-navy underline decoration-line underline-offset-4 hover:decoration-orange">
                Search homes
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
