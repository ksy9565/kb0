<template>
  <div>
    <h2>REF 기본</h2>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const x = ref(10);
const y = ref(0);
const result = ref(0);

const add = () => {
  result.value = x.value + y.value;
};
</script>

<style scoped>
/*  */
</style>
