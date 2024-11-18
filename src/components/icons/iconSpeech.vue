<template>
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 33"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    id="speechIcon"
  >
    <path
      d="M20.6667 7.8151C20.6667 5.23778 18.5773 3.14844 16 3.14844C13.4227 3.14844 11.3333 5.23778 11.3333 7.8151V16.4818C11.3333 19.0591 13.4227 21.1484 16 21.1484C18.5773 21.1484 20.6667 19.0591 20.6667 16.4818V7.8151Z"
      :stroke="pathStyle?.color"
      stroke-width="2.66667"
      stroke-linejoin="round"
    />
    <path
      d="M6 15.8203C6 21.343 10.4773 25.8203 16 25.8203M16 25.8203C21.5227 25.8203 26 21.343 26 15.8203M16 25.8203V29.8203"
      :stroke="pathStyle?.color"
      stroke-width="2.66667"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  isActive: {
    type: Boolean,
    default: false
  }
})

const pathStyle = ref({
  color: '#cccccc'
})

//被點擊時更換線條顏色
watch(
  () => props.isActive,
  (boolean) => {
    pathStyle.value.color = boolean ? '#D35F46' : '#cccccc'
  }
)
</script>
