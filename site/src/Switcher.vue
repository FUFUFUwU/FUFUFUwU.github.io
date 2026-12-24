<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Lang } from './content'
const { t,locale } = useI18n()
const options = ['zh','en'] as const
defineEmits<{change:[lang:Lang]}>()
</script>
<template>
  <div class="languages" role="group" :aria-label="t('lang')">
    <button v-for="code in options" :key="code" :lang="code" :aria-pressed="locale===code" @click="$emit('change',code)">{{code==='zh'?'中文':'EN'}}</button>
  </div>
</template>
