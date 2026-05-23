<script setup lang="ts">
import { useThemeStore } from '~/stores/theme'
import { usePortfolioStore } from '~/stores/portfolio'
import AdminDashboard from '~/components/AdminDashboard.vue'

const themeStore = useThemeStore()
const portfolioStore = usePortfolioStore()

onMounted(() => {
  themeStore.initTheme()
  
  // Listen for Ctrl+Shift+Space to toggle admin
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.code === 'Space') {
      e.preventDefault()
      portfolioStore.toggleAdmin()
    }
  })
})
</script>

<template>
  <div>
    <NuxtPage />
    <AdminDashboard />
  </div>
</template>
