import { describe, it, expect } from "vitest";
import { Mortgage } from "@/models";

describe("Mortgage class", () => {
  describe("constructor", () => {
    it("should create a Mortgage instance with correct values", () => {
      const mortgage = new Mortgage(2326.02, { nominal: 0.05, effective: 0.0512 }, 5, 400000, 25);
      expect(mortgage.amount).toBe(2326.02);
      expect(mortgage.rate.nominal).toBe(0.05);
      expect(mortgage.rate.effective).toBe(0.0512);
      expect(mortgage.term).toBe(5);
      expect(mortgage.principal).toBe(400000);
      expect(mortgage.amortization).toBe(25);
    });
  });

  describe("fromRequestResponse", () => {
    it("should create a Mortgage instance from request and response", () => {
      const request = {
        principal: 400000,
        amortization: 25,
        rate: 0.05,
        term: 5,
      };
      const response = {
        amount: 2326.02,
        rate: { nominal: 0.05, effective: 0.0512 },
        term: 5,
      };
      const mortgage = Mortgage.fromRequestResponse(request, response);
      expect(mortgage.amount).toBe(2326.02);
      expect(mortgage.rate.nominal).toBe(0.05);
      expect(mortgage.rate.effective).toBe(0.0512);
      expect(mortgage.term).toBe(5);
      expect(mortgage.principal).toBe(400000);
      expect(mortgage.amortization).toBe(25);
    });
  });

  describe("termInterest", () => {
    it("should calculate the total interest paid over the term", () => {
      const mortgage = new Mortgage(2326.42, { nominal: 0.05, effective: 0.049487 }, 5, 400000, 25);
      const interest = mortgage.termInterest;
      expect(interest).toBeLessThan(95000);
      expect(interest).toBeGreaterThan(90000);
    });
  });

  describe("termPayments", () => {
    it("should calculate the total payments made over the term", () => {
      const mortgage = new Mortgage(2326.02, { nominal: 0.05, effective: 0.0512 }, 5, 400000, 25);
      const payments = mortgage.termPayments;
      expect(payments).toBeCloseTo(2326.02 * 60);
    });
  });

  describe("termBalance", () => {
    it("should calculate the remaining balance after the term", () => {
      const mortgage = new Mortgage(2326.02, { nominal: 0.05, effective: 0.0512 }, 5, 400000, 25);
      const balance = mortgage.termBalance;
      expect(balance).toBeCloseTo(400000 - (2326.02 * 60 - mortgage.termInterest));
    });
  });
});
