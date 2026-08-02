import { describe, it, expect, vi, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import MortgageInput from "@/components/MortgageInput.vue";
import { mortgageService } from "@/services";
import { useMortgageStore } from "@/stores/mortgage";
import type { MortgageResponse } from "@/models";
import { Mortgage } from "@/models";

vi.mock("@/services", () => ({
  mortgageService: {
    getMortgage: vi.fn(),
  },
}));

const mockMortgage = new Mortgage(400_000, { nominal: 0.05, effective: 0.0512 }, 5, 400_000, 300);
describe("MortgageInput", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.resetAllMocks();

    const store = useMortgageStore();
    store.addMortgage(mockMortgage);
  });

  it("renders inputs with the indexed mortgage from store", () => {
    const wrapper = mount(MortgageInput, { props: { mortgageIndex: 0 } });

    const inputs = wrapper.findAll("input");
    expect(inputs[0]!.element.value).toBe("400000");
    expect(inputs[1]!.element.value).toBe("0.05");
    expect(inputs[2]!.element.value).toBe("300");
    expect(inputs[3]!.element.value).toBe("5");
  });

  it("renders a Calculate button", () => {
    const wrapper = mount(MortgageInput);
    expect(wrapper.find("button").text()).toBe("Calculate");
  });

  it("calls getMortgage with the current input values when Calculate is clicked", async () => {
    vi.mocked(mortgageService.getMortgage).mockResolvedValue(mockMortgage);
    const wrapper = mount(MortgageInput, {
      props: { mortgageIndex: 0 },
    });

    await wrapper.find("button").trigger("click");
    const inputs = wrapper.findAll("input");
    const request = {
      principal: Number(inputs[0]!.element.value),
      rate: Number(inputs[1]!.element.value),
      amortization: Number(inputs[2]!.element.value),
      term: Number(inputs[3]!.element.value),
    };

    expect(mortgageService.getMortgage).toHaveBeenCalledWith(request);
  });

  it("sets the mortgage in the store after a successful calculation", async () => {
    const otherMortgage = new Mortgage(
      4321.0,
      { nominal: 0.04, effective: 0.0408 },
      10,
      200_000,
      120,
    );

    vi.mocked(mortgageService.getMortgage).mockResolvedValue(otherMortgage);
    const wrapper = mount(MortgageInput, { props: { mortgageIndex: 0 } });

    await wrapper.find("button").trigger("click");
    await vi.waitUntil(() => vi.mocked(mortgageService.getMortgage).mock.results[0]?.value);

    const store = useMortgageStore();
    expect(store.mortgages).toHaveLength(1);
    expect(store.mortgages[0]).toEqual(otherMortgage);
  });

  it("updates the request when inputs are changed", async () => {
    vi.mocked(mortgageService.getMortgage).mockResolvedValue(mockMortgage);
    const wrapper = mount(MortgageInput);

    const inputs = wrapper.findAll("input");
    await inputs[0]!.setValue("350000");
    await inputs[3]!.setValue("3");

    await wrapper.find("button").trigger("click");

    expect(mortgageService.getMortgage).toHaveBeenCalledWith(
      expect.objectContaining({ principal: 350000, term: 3 }),
    );
  });
});
