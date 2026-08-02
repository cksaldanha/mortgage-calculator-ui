<script setup lang="ts">

  import { ref } from 'vue';
  import { mortgageService } from '@/services';
  import { useMortgageStore } from '@/stores/mortgage.ts';
  import type { MortgageRequest } from '@/models';

  interface Props {
    mortgageIndex: number;
  }

  const props = defineProps<Props>();
  const mortgageStore = useMortgageStore();
  const currentMortgage = mortgageStore.mortgages[props.mortgageIndex];

  const form = ref({
    principal: currentMortgage?.principal || 0 ,
    rate: currentMortgage?.rate.nominal || 0,
    amortization: currentMortgage?.amortization || 0,
    term: currentMortgage?.term || 0,
  })

  async function handleSubmit() {
    const request: MortgageRequest = {
      principal: form.value.principal,
      rate: form.value.rate,
      amortization: form.value.amortization,
      term: form.value.term,
    };

    mortgageStore.setMortgage(props.mortgageIndex, await mortgageService.getMortgage(request));
  }

</script>

<template>
  <div class="container">
    <div class="input">
      <label for="principal">Principal:</label>
      <input v-model.number="form.principal">
    </div>
    <div class="input">
      <label for="rate">Rate:</label>
      <input v-model.number="form.rate">
    </div>
    <div class="input">
      <label for="amortization">Amortization:</label>
      <input v-model.number="form.amortization">
    </div>
    <div class="input">
      <label for="term">Term:</label>
      <input v-model.number="form.term">
    </div>
    <button class="submit" @click.prevent="handleSubmit">Calculate</button>
  </div>
  <hr/>
  
</template>

<style scoped>
.container {
  display: flex;
  width: 350px;
  flex-direction: column;
  border: 1px solid black;
  border-radius: 5px;
  padding: 10px;
  gap: 5px;
}
.input {
  display: flex;
  justify-content: space-between;
}
.submit {
  margin-top: 10px;
  align-self: center;
}
</style>
