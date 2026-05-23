import { defineStore } from 'pinia'

export const usePortfolioStore = defineStore('portfolio', () => {
  const { data: portfolioData, refresh } = useAsyncData('portfolio', () => $fetch('/api/data'))

  const isAdminOpen = ref(false)

  const saveData = async () => {
    try {
      await $fetch('/api/data', {
        method: 'POST',
        body: portfolioData.value
      })
      alert('Data saved successfully!')
    } catch (error) {
      console.error('Failed to save data:', error)
      alert('Failed to save data.')
    }
  }

  const toggleAdmin = () => {
    isAdminOpen.value = !isAdminOpen.value
  }

  return {
    portfolioData,
    isAdminOpen,
    saveData,
    toggleAdmin,
    refresh
  }
})
