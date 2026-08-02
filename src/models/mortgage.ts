export interface MortgageRequest {
  principal: number;
  amortization: number;
  rate: number;
  term: number;
}
export const createMortgageRequest = (
  principal: number,
  amortization: number,
  rate: number,
  term: number,
): MortgageRequest => {
  return {
    principal,
    amortization,
    rate,
    term,
  };
};

export interface MortgageResponse {
  amount: number;
  rate: {
    nominal: number;
    effective: number;
  };
  term: number;
}
export const createMortgageResponse = (
  amount: number,
  nominalRate: number,
  effectiveRate: number,
  term: number,
): MortgageResponse => {
  return {
    amount,
    rate: {
      nominal: nominalRate,
      effective: effectiveRate,
    },
    term,
  };
};

export class Mortgage {
  readonly amount: number;
  readonly rate: { nominal: number; effective: number };
  readonly term: number;
  readonly principal: number;
  readonly amortization: number;

  constructor(
    amount: number,
    rate: { nominal: number; effective: number },
    term: number,
    principal: number,
    amortization: number,
  ) {
    this.amount = amount;
    this.rate = { nominal: rate.nominal, effective: rate.effective };
    this.term = term;
    this.principal = principal;
    this.amortization = amortization;
  }

  get termInterest(): number {
    const monthlyRate = this.rate.effective / 12;
    const numberOfPayments = this.term * 12;
    let balance = this.principal;
    let totalInterest = 0;
    for (let i = 0; i < numberOfPayments && balance > 0; i++) {
      const interest = balance * monthlyRate;
      totalInterest += interest;
      balance -= Math.min(balance, this.amount - interest);
    }
    return totalInterest;
  }

  get termPayments(): number {
    return this.amount * this.term * 12;
  }

  get termBalance(): number {
    return this.principal - (this.termPayments - this.termInterest);
  }

  static fromRequestResponse(request: MortgageRequest, response: MortgageResponse): Mortgage {
    return new Mortgage(
      response.amount,
      { nominal: response.rate.nominal, effective: response.rate.effective },
      request.term,
      request.principal,
      request.amortization,
    );
  }
}
