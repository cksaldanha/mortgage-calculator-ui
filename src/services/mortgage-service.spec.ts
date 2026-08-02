import { describe, it, expect, vi, beforeEach } from "vitest";
import { mortgageService } from "@/services";
import mortgageClient from "../client/mortgage-client";
import type { MortgageRequest, MortgageResponse } from "@/models";
import { Mortgage } from "@/models";

vi.mock("../client/mortgage-client", () => ({
  default: { get: vi.fn() },
}));

const mockRequest: MortgageRequest = {
  principal: 400_000,
  amortization: 25,
  rate: 0.05,
  term: 5,
};

const mockResponse: MortgageResponse = {
  amount: 2326.02,
  rate: { nominal: 0.05, effective: 0.0512 },
  term: 5,
};

describe("getMortgage", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("calls the correct endpoint with the request params", async () => {
    vi.mocked(mortgageClient.get).mockResolvedValue({ data: mockResponse });

    await mortgageService.getMortgage(mockRequest);

    expect(mortgageClient.get).toHaveBeenCalledWith("/v1/mortgages", {
      params: {
        principal: mockRequest.principal,
        amortization: mockRequest.amortization,
        rate: mockRequest.rate,
        term: mockRequest.term,
      },
    });
  });

  it("returns the response data", async () => {
    vi.mocked(mortgageClient.get).mockResolvedValue({ data: mockResponse });

    const result = await mortgageService.getMortgage(mockRequest);

    expect(result).toBeInstanceOf(Mortgage);
    expect(result).toEqual(Mortgage.fromRequestResponse(mockRequest, mockResponse));
  });
});
