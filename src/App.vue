<script setup lang="ts">
import CostSummary from '@/components/CostSummary.vue';
import MortgageInput from '@/components/MortgageInput.vue';
import { useMortgageStore } from '@/stores/mortgage';
import { mortgageService } from '@/services';
import { onBeforeMount, ref } from 'vue';

const mortgageStore = useMortgageStore();
const isReady = ref(false);

onBeforeMount(async () => {
  try {
    const initialMortgage = await mortgageService.getMortgage({
      principal: 200_000,
      rate: 0.05,
      amortization: 300,
      term: 5,
    });
    mortgageStore.addMortgage(initialMortgage);
    isReady.value = true;
  } catch (error) {
    console.error('Error fetching initial mortgage: ', error);
  }
});
</script>

<template>
  <template v-if="isReady">
    <MortgageInput v-for="(_, index) in mortgageStore.mortgages" :key="index" :mortgageIndex="index" />
    <CostSummary />
  </template>
</template>

<style scoped>
</style>
