export type YearRow = {
  year: number;
  principal: number;
  interest: number;
  balance: number;
};

export type MortgageEstimate = {
  loanAmount: number;
  monthlyPrincipalInterest: number;
  monthlyTax: number;
  monthlyInsurance: number;
  monthlyHoa: number;
  monthlyPmi: number;
  monthlyTotal: number;
  totalInterest: number;
  totalOfPayments: number;
  payoffYear: number;
  schedule: YearRow[];
};

export function monthlyPrincipalAndInterest(principal: number, annualRatePercent: number, years: number): number {
  const months = Math.round(years * 12);
  if (principal <= 0 || months <= 0) return 0;
  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate === 0) return principal / months;
  const factor = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * factor) / (factor - 1);
}

export function pmiApplies(price: number, downPayment: number): boolean {
  if (price <= 0) return false;
  return downPayment / price < 0.2 - 1e-9;
}

export function estimateMortgage(input: {
  price: number;
  downPayment: number;
  annualRatePercent: number;
  years: number;
  taxAnnual: number;
  insuranceAnnual: number;
  hoaMonthly: number;
  pmiAnnualPercent: number;
  includePmi: boolean;
  start?: Date;
}): MortgageEstimate {
  const price = Math.max(0, input.price);
  const downPayment = Math.min(Math.max(0, input.downPayment), price);
  const years = Math.max(0, input.years);
  const months = Math.round(years * 12);
  const loanAmount = Math.max(0, price - downPayment);
  const monthlyRate = Math.max(0, input.annualRatePercent) / 100 / 12;
  const payment = monthlyPrincipalAndInterest(loanAmount, Math.max(0, input.annualRatePercent), years);
  const monthlyTax = Math.max(0, input.taxAnnual) / 12;
  const monthlyInsurance = Math.max(0, input.insuranceAnnual) / 12;
  const monthlyHoa = Math.max(0, input.hoaMonthly);
  const usePmi = input.includePmi && pmiApplies(price, downPayment) && loanAmount > 0;
  const monthlyPmi = usePmi ? (loanAmount * (Math.max(0, input.pmiAnnualPercent) / 100)) / 12 : 0;

  const schedule: YearRow[] = [];
  let balance = loanAmount;
  let totalInterest = 0;
  if (loanAmount > 0 && months > 0) {
    const yearCount = Math.ceil(months / 12);
    for (let year = 1; year <= yearCount; year += 1) {
      let principalPaid = 0;
      let interestPaid = 0;
      const monthCount = Math.min(12, months - (year - 1) * 12);
      for (let month = 0; month < monthCount; month += 1) {
        const interest = monthlyRate === 0 ? 0 : balance * monthlyRate;
        let principal = payment - interest;
        if (principal > balance || month + (year - 1) * 12 === months - 1) principal = balance;
        if (principal < 0) principal = 0;
        balance = Math.max(0, balance - principal);
        principalPaid += principal;
        interestPaid += interest;
      }
      totalInterest += interestPaid;
      schedule.push({ year, principal: principalPaid, interest: interestPaid, balance });
    }
  }

  const monthlyTotal = payment + monthlyTax + monthlyInsurance + monthlyHoa + monthlyPmi;
  const start = input.start ?? new Date();
  const payoff = new Date(start.getFullYear(), start.getMonth() + months, 1);

  return {
    loanAmount,
    monthlyPrincipalInterest: payment,
    monthlyTax,
    monthlyInsurance,
    monthlyHoa,
    monthlyPmi,
    monthlyTotal,
    totalInterest,
    totalOfPayments: monthlyTotal * months,
    payoffYear: months > 0 ? payoff.getFullYear() : start.getFullYear(),
    schedule,
  };
}
