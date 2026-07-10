import { describe, it, expect, beforeEach, vi } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { useMortgageStore } from "@/stores/mortgage.ts";
import { Mortgage } from "@/models";

const mockMortgage = new Mortgage(100_000, { nominal: 0.05, effective: 0.0512 }, 5, 100_000, 25);

describe("useMortgageStore", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("initializes with empty state", () => {
    const store = useMortgageStore();
    expect(store.mortgages).toEqual([]);
  });

  describe("addMortgage", () => {
    it("should set initialBalance on first mortgage", () => {
      const store = useMortgageStore();
      store.addMortgage(mockMortgage);
      expect(store.initialBalance).toBe(mockMortgage.principal);
    });

    it("does not overwrite initialBalance on subsequent mortgages", () => {
      const store = useMortgageStore();
      store.addMortgage(mockMortgage);
      store.addMortgage(
        new Mortgage(300_000, { nominal: 0.05, effective: 0.0512 }, 5, 300_000, 25),
      );
      expect(store.initialBalance).toBe(mockMortgage.principal);
    });
  });

  describe("getters", () => {
    it("calculates total interest correctly", () => {
      const store = useMortgageStore();
      store.addMortgage(mockMortgage);
      const totalInterest = store.totalInterest;
      expect(totalInterest).toBeGreaterThan(0);
    });

    it("calculates total payments correctly", () => {
      const store = useMortgageStore();
      store.addMortgage(mockMortgage);
      const totalPayments = store.totalPayments;
      expect(totalPayments).toBeGreaterThan(0);
    });

    describe("balanceRemaining", () => {
      it("should return undefined when no initialBalance is set", () => {
        const store = useMortgageStore();
        expect(store.balanceRemaining).toBeUndefined();
      });

      it("should return correct balance when mortgages are present", () => {
        const store = useMortgageStore();
        store.addMortgage(mockMortgage);
        const expectedBalance = store.initialBalance! - (store.totalPayments - store.totalInterest);
        expect(store.balanceRemaining).toBe(expectedBalance);
      });
    });
  });
});
