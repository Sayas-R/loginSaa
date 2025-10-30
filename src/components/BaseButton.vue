<template>
  <q-btn
    :color="color"
    :size="size"
    :label="label"
    @click="$emit('click')"
  />
</template>

<script setup>
defineProps({
  color: {
    type: String,
    default: 'primary',
  },
  size: {
    type: String,
    default: 'md',
  },
  label: {
    type: String,
    default: '',
  },
});

defineEmits(['click']);


</script>