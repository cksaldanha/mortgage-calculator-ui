import mortgageClient from "../client/mortgage-client.ts";
import type { MortgageRequest } from "@/models";
import { Mortgage } from "@/models";

export async function getMortgage(request: MortgageRequest): Promise<Mortgage> {
  const response = await mortgageClient.get("/v1/mortgages", {
    params: {
      principal: request.principal,
      amortization: request.amortization,
      rate: request.rate,
      term: request.term,
    },
  });
  return Mortgage.fromRequestResponse(request, response.data);
}
