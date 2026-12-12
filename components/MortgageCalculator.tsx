"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { trackMortgageCalculatorUse } from "@/components/Analytics";
import { estimateMortgage, pmiApplies } from "@/lib/mortgage";
import { site } from "@/lib/site";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const precise = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });

const terms = [30, 20, 15, 10] as const;

type DownMode = "percent" | "dollar";
type TaxMode = "percent" | "dollar";

function clamp(value: number, min: number, max: number) {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-navy">{label}</span>
      {hint ? <span className="mt-0.5 block text-sm text-slate">{hint}</span> : null}
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

const numberClass =
  "min-h-11 w-full rounded-2xl border border-line bg-white px-3 text-navy outline-none focus:border-navy";
const rangeClass = "mt-3 h-2 w-full accent-navy";

export function MortgageCalculator() {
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

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
      <form
        className="grid gap-6 rounded-3xl border border-line bg-white p-5 sm:p-7"
        onSubmit={(event) => event.preventDefault()}
        onChangeCapture={markUsed}
        onClickCapture={(event) => {
          if ((event.target as HTMLElement).closest("button")) markUsed();
        }}
      >
        <Field label="Home price">
          <input
            className={numberClass}
            type="number"
            inputMode="decimal"
            min={0}
            step={1000}
            value={price}
            aria-label="Home price in dollars"
            onChange={(event) => setPriceValue(Number(event.target.value))}
          />
          <input className={rangeClass} type="range" min={100000} max={1500000} step={5000} value={Math.min(price, 1500000)} aria-label="Home price slider" onChange={(event) => setPriceValue(Number(event.target.value))} />
        </Field>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">Down payment</legend>
          <div className="mt-2 flex gap-2">
            {(["percent", "dollar"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={downMode === mode}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold ${downMode === mode ? "bg-navy text-white" : "border border-line bg-white text-navy"}`}
                onClick={() => setDownMode(mode)}
              >
                {mode === "percent" ? "%" : "$"}
              </button>
            ))}
          </div>
          {downMode === "percent" ? (
            <>
              <input className={`${numberClass} mt-3`} type="number" inputMode="decimal" min={0} max={100} step={0.1} value={round1(downPercent)} aria-label="Down payment percent" onChange={(event) => setDown(Number(event.target.value), "percent")} />
              <input className={rangeClass} type="range" min={0} max={100} step={1} value={downPercent} aria-label="Down payment percent slider" onChange={(event) => setDown(Number(event.target.value), "percent")} />
            </>
          ) : (
            <>
              <input className={`${numberClass} mt-3`} type="number" inputMode="decimal" min={0} max={price} step={1000} value={Math.round(downDollars)} aria-label="Down payment in dollars" onChange={(event) => setDown(Number(event.target.value), "dollar")} />
              <input className={rangeClass} type="range" min={0} max={Math.max(price, 1)} step={1000} value={Math.min(downDollars, price)} aria-label="Down payment dollar slider" onChange={(event) => setDown(Number(event.target.value), "dollar")} />
            </>
          )}
          <p className="mt-2 text-sm text-slate">{money.format(Math.min(downPayment, price))} · {price === 0 ? "0" : round1(Math.min(downPayment, price) / price * 100)}% down</p>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">Loan term</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {terms.map((term) => (
              <button
                key={term}
                type="button"
                aria-pressed={termChoice === term}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold ${termChoice === term ? "bg-navy text-white" : "border border-line bg-white text-navy"}`}
                onClick={() => setTermChoice(term)}
              >
                {term}-year
              </button>
            ))}
            <button
              type="button"
              aria-pressed={termChoice === "custom"}
              className={`min-h-11 rounded-full px-4 text-sm font-semibold ${termChoice === "custom" ? "bg-navy text-white" : "border border-line bg-white text-navy"}`}
              onClick={() => setTermChoice("custom")}
            >
              Custom
            </button>
          </div>
          {termChoice === "custom" ? (
            <input className={`${numberClass} mt-3`} type="number" min={1} max={40} step={1} value={customYears} aria-label="Custom loan term in years" onChange={(event) => setCustomYears(clamp(Number(event.target.value), 1, 40))} />
          ) : null}
        </fieldset>

        <Field label="Interest rate" hint="Example rate you can change. This is not a live quote from a lender.">
          <input className={numberClass} type="number" inputMode="decimal" min={0} max={20} step={0.05} value={rate} aria-label="Example interest rate percent" onChange={(event) => setRate(clamp(Number(event.target.value), 0, 20))} />
          <input className={rangeClass} type="range" min={0} max={12} step={0.05} value={Math.min(rate, 12)} aria-label="Example interest rate slider" onChange={(event) => setRate(Number(event.target.value))} />
        </Field>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">Property tax</legend>
          <p className="mt-0.5 text-sm text-slate">Starts at about 1% a year, a Central Florida estimate you can change.</p>
          <div className="mt-2 flex gap-2">
            {(["percent", "dollar"] as const).map((mode) => (
              <button key={mode} type="button" aria-pressed={taxMode === mode} className={`min-h-11 rounded-full px-4 text-sm font-semibold ${taxMode === mode ? "bg-navy text-white" : "border border-line bg-white text-navy"}`} onClick={() => setTaxMode(mode)}>
                {mode === "percent" ? "% / year" : "$ / year"}
              </button>
            ))}
          </div>
          {taxMode === "percent" ? (
            <>
              <input className={`${numberClass} mt-3`} type="number" inputMode="decimal" min={0} max={5} step={0.05} value={round2(taxPercent)} aria-label="Property tax percent per year" onChange={(event) => setTax(Number(event.target.value), "percent")} />
              <input className={rangeClass} type="range" min={0} max={3} step={0.05} value={Math.min(taxPercent, 3)} aria-label="Property tax percent slider" onChange={(event) => setTax(Number(event.target.value), "percent")} />
            </>
          ) : (
            <>
              <input className={`${numberClass} mt-3`} type="number" inputMode="decimal" min={0} step={100} value={Math.round(taxDollars)} aria-label="Property tax dollars per year" onChange={(event) => setTax(Number(event.target.value), "dollar")} />
              <input className={rangeClass} type="range" min={0} max={20000} step={100} value={Math.min(taxDollars, 20000)} aria-label="Property tax dollar slider" onChange={(event) => setTax(Number(event.target.value), "dollar")} />
            </>
          )}
        </fieldset>

        <Field label="Homeowners insurance" hint="Annual dollars. The starting figure is an example for Florida, not a quote.">
          <input className={numberClass} type="number" inputMode="decimal" min={0} step={100} value={insurance} aria-label="Homeowners insurance dollars per year" onChange={(event) => setInsurance(clamp(Number(event.target.value), 0, 50000))} />
          <input className={rangeClass} type="range" min={0} max={12000} step={100} value={Math.min(insurance, 12000)} aria-label="Homeowners insurance slider" onChange={(event) => setInsurance(Number(event.target.value))} />
        </Field>

        <Field label="HOA dues" hint="Monthly dollars. Leave at zero if there is no association.">
          <input className={numberClass} type="number" inputMode="decimal" min={0} step={10} value={hoa} aria-label="HOA dues dollars per month" onChange={(event) => setHoa(clamp(Number(event.target.value), 0, 2000))} />
          <input className={rangeClass} type="range" min={0} max={800} step={10} value={Math.min(hoa, 800)} aria-label="HOA dues slider" onChange={(event) => setHoa(Number(event.target.value))} />
        </Field>

        <fieldset>
          <legend className="text-sm font-semibold text-navy">Mortgage insurance (PMI)</legend>
          <p className="mt-0.5 text-sm text-slate">
            {belowTwenty
              ? "Estimated when the down payment is under 20%. The starting rate is 0.6% of the loan each year."
              : "No PMI in this estimate because the down payment is 20% or more."}
          </p>
          <label className="mt-3 flex min-h-11 items-center gap-3 text-sm font-semibold text-navy">
            <input type="checkbox" checked={includePmi} onChange={(event) => setIncludePmi(event.target.checked)} />
            Include PMI
          </label>
          <input className={`${numberClass} mt-3`} type="number" inputMode="decimal" min={0} max={3} step={0.05} value={pmiRate} aria-label="PMI annual percent of the loan" disabled={!includePmi || !belowTwenty} onChange={(event) => setPmiRate(clamp(Number(event.target.value), 0, 3))} />
          <input className={rangeClass} type="range" min={0} max={1.5} step={0.05} value={Math.min(pmiRate, 1.5)} aria-label="PMI rate slider" disabled={!includePmi || !belowTwenty} onChange={(event) => setPmiRate(Number(event.target.value))} />
        </fieldset>
      </form>

      <div className="grid gap-5">
        <section className="rounded-3xl bg-navy p-6 text-white sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Estimated monthly payment</p>
          <p className="mt-3 font-display text-5xl">{money.format(result.monthlyTotal)}</p>
          <p className="mt-3 text-white/80">Principal, interest, tax, insurance, HOA, and PMI at the example rate of {rate}%.</p>
        </section>

        <section className="rounded-3xl border border-line bg-white p-6">
          <h2 className="text-2xl text-navy">Monthly breakdown</h2>
          <div className="mt-4 flex h-4 overflow-hidden rounded-full bg-cream" aria-hidden="true">
            {parts.map((part) =>
              part.value > 0 && barTotal > 0 ? (
                <span key={part.name} className={part.color} style={{ width: `${(part.value / barTotal) * 100}%` }} />
              ) : null,
            )}
          </div>
          <ul className="mt-4 grid gap-2">
            {parts.map((part) => (
              <li key={part.name} className="flex items-center justify-between gap-3 text-slate">
                <span className="inline-flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-full ${part.color}`} aria-hidden="true" />
                  {part.name}
                </span>
                <span className="font-semibold text-navy">{precise.format(part.value)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-line bg-white p-6">
          <h2 className="text-2xl text-navy">Loan summary</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <Summary label="Loan amount" value={money.format(result.loanAmount)} />
            <Summary label="Total interest" value={money.format(result.totalInterest)} />
            <Summary label="Total of all payments" value={money.format(result.totalOfPayments)} />
            <Summary label="Payoff year" value={String(result.payoffYear)} />
          </dl>
          <p className="mt-4 text-sm text-slate">Payoff year assumes the first payment is this month. PMI, when it applies, is counted for the full term.</p>
          <button
            type="button"
            className="mt-4 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4"
            aria-expanded={showSchedule}
            onClick={() => setShowSchedule((open) => !open)}
          >
            {showSchedule ? "Hide annual schedule" : "Show annual schedule"}
          </button>
          {showSchedule && result.schedule.length > 0 ? (
            <div className="mt-4 max-h-80 overflow-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Annual amortization schedule</caption>
                <thead className="text-navy">
                  <tr>
                    <th className="py-2 pr-3 font-semibold">Year</th>
                    <th className="py-2 pr-3 font-semibold">Principal</th>
                    <th className="py-2 pr-3 font-semibold">Interest</th>
                    <th className="py-2 font-semibold">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.schedule.map((row) => (
                    <tr key={row.year} className="border-t border-line text-slate">
                      <td className="py-2 pr-3">{row.year}</td>
                      <td className="py-2 pr-3">{money.format(row.principal)}</td>
                      <td className="py-2 pr-3">{money.format(row.interest)}</td>
                      <td className="py-2">{money.format(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>

        <section className="rounded-3xl border border-orange/40 bg-[#fff8f3] p-6">
          <h2 className="text-2xl text-navy">This is an estimate</h2>
          <p className="mt-3 leading-relaxed text-slate">
            These numbers are for illustration only. They are not a loan offer or a quoted rate. Actual rates, taxes, insurance, HOA dues, and mortgage insurance depend on the lender, the property, and your credit. Confirm them before you make an offer.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-5 font-semibold text-white">
              Contact Sanjeev
            </Link>
            <a href={site.phoneTel} className="inline-flex min-h-11 items-center justify-center rounded-full border border-navy/15 bg-white px-5 font-semibold text-navy">
              Call {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-navy/15 bg-white px-5 font-semibold text-navy">
              {site.email}
            </a>
            <a href={site.searchUrl} rel="noopener" className="inline-flex min-h-11 items-center justify-center rounded-full border border-navy/15 bg-white px-5 font-semibold text-navy">
              Search homes
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-slate">{label}</dt>
      <dd className="font-display text-2xl text-navy">{value}</dd>
    </div>
  );
}

function round1(value: number) {
  return Math.round(value * 10) / 10;
}

function round2(value: number) {
  return Math.round(value * 100) / 100;
}
