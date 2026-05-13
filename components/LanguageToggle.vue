<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const toggle = () => {
  locale.value = locale.value === 'en' ? 'id' : 'en'
  if (import.meta.client) localStorage.setItem('language', locale.value)
}
</script>

<template>
  <div class="fixed top-6 right-6 z-50">
    <button
      class="glass flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold hover:scale-105 transition-transform text-[var(--text-primary)]"
      @click="toggle"
    >
      <span class="text-lg">{{ locale === "en" ? "🇺🇸" : "🇮🇩" }}</span>
      <span>{{ locale.toUpperCase() }}</span>
    </button>
  </div>
</template>
