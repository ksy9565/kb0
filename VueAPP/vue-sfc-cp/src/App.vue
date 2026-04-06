<template>
  <div class="app-shell">
    <!-- <StyleExample /> -->
    <!-- <SlotExample /> -->
    <!-- <DynamicExample /> -->
    <ProvideInjectExample />
  </div>
</template>

<script>
import StyleExample from './examples/StyleExample.vue';
import SlotExample from './examples/SlotExample.vue';
import DynamicExample from './examples/DynamicExample.vue';
import ProvideInjectExample from './examples/ProvideInjectExample.vue';

export default {
  name: 'App',
  components: {
    StyleExample,
    SlotExample,
    DynamicExample,
    ProvideInjectExample,
  },
};
</script>

<style>
.app-shell {
  padding: 30px;
}
</style>
