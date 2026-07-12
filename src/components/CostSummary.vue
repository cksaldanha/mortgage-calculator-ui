<script setup lang="ts">
import { computed } from 'vue';
import { useMortgageStore } from '../stores/mortgage.ts';

const mortgageStore = useMortgageStore();

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'CAD',
})

const formattedInterest = computed(() => formatter.format(mortgageStore.totalInterest));
const formattedBalance = computed(() => formatter.format(mortgageStore.balanceRemaining ?? 0));
</script>


<template>
  <div>
    <p>Interest total: {{ formattedInterest }}</p>
    <p>Balance remaining: {{ formattedBalance }}</p>
  </div>
</template>

<style scoped>
</style>
