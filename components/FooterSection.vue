<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<template>
  <footer class="py-8 border-t border-[var(--glass-border)]">
    <div class="container">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-[var(--text-secondary)] text-sm">{{ t('footer.copyright') }}</p>
        <p class="text-[var(--text-secondary)] text-sm flex items-center gap-2">
          {{ t('footer.madeWith') }}
          <span class="animate-pulse">❤️</span>
          &amp; Nuxt 3 + Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
</template>
