export interface CompoundInterestResult {
  finalAmount: number;
  totalInvested: number;
  totalInterest: number;
  monthlyBreakdown: {
    month: number;
    deposit: number;
    interest: number;
    balance: number;
  }[];
}

export function calculateCompoundInterest(
  initialAmount: number,
  monthlyDeposit: number,
  annualRate: number,
  months: number
): CompoundInterestResult {
  const monthlyRate = annualRate / 100 / 12;
  let balance = initialAmount;
  const monthlyBreakdown = [];
  let totalDeposits = initialAmount;

  for (let month = 1; month <= months; month++) {
    const interest = balance * monthlyRate;
    balance = balance + interest + monthlyDeposit;
    totalDeposits += monthlyDeposit;

    monthlyBreakdown.push({
      month,
      deposit: monthlyDeposit,
      interest: Math.round(interest * 100) / 100,
      balance: Math.round(balance * 100) / 100,
    });
  }

  return {
    finalAmount: Math.round(balance * 100) / 100,
    totalInvested: totalDeposits,
    totalInterest: Math.round((balance - totalDeposits) * 100) / 100,
    monthlyBreakdown,
  };
}

export function calculateEmergencyFund(
  monthlyExpenses: number,
  months: number = 6
): number {
  return monthlyExpenses * months;
}

export function calculateRetirementGoal(
  monthlyIncome: number,
  yearsInRetirement: number = 25,
  replacementRate: number = 0.8
): number {
  return monthlyIncome * replacementRate * 12 * yearsInRetirement;
}
