import { defineStore } from "pinia";
import type { Mortgage } from "@/models";

export const useMortgageStore = defineStore("mortgage", {
  state: () => {
    return {
      initialBalance: undefined as number | undefined,
      mortgages: [] as Mortgage[],
    };
  },

  actions: {
    addMortgage(mortgage: Mortgage) {
      if (this.initialBalance === undefined) {
        this.initialBalance = mortgage.principal;
      }
      this.mortgages.push(mortgage);
    },
    setMortgage(index: number, mortgage: Mortgage) {
      if (index < 0 || index >= this.mortgages.length) {
        throw new Error("Index out of bounds");
      }
      if (index === 0) {
        this.initialBalance = mortgage.principal;
      }
      this.mortgages[index] = mortgage;
    },
    removeMortgage(index: number) {
      if (index < 0 || index >= this.mortgages.length) {
        throw new Error("Index out of bounds");
      }
      this.mortgages.splice(index, 1);
    },
  },

  getters: {
    count(state): number {
      return state.mortgages.length;
    },
    totalInterest(state): number {
      return state.mortgages.reduce((total, mortgage) => {
        return total + mortgage.termInterest;
      }, 0);
    },
    totalPayments(state): number {
      return state.mortgages.reduce((total, mortgage) => {
        return total + mortgage.termPayments;
      }, 0);
    },
    balanceRemaining(state): number | undefined {
      if (state.initialBalance === undefined) {
        return undefined;
      }
      return state.initialBalance - (this.totalPayments - this.totalInterest);
    },
  },
});
