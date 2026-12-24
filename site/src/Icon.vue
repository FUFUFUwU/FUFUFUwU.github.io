<script setup lang="ts">
const paths = {
  mail:'M3 5h18v14H3z M3 6l9 7 9-7',
  down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  up:'M12 21V3m-7 7 7-7 7 7',
  go:'M5 19 19 5M6 5h13v13',
  plus:'M5 12h14M12 5v14',
  close:'M5 5l14 14M5 19 19 5',
  menu:'M3 8h18M3 16h18',
  pin:'M12 22Q4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
}
defineProps<{ name:keyof typeof paths }>()
</script>
<template>
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path :d="paths[name]"/></svg>
</template>
