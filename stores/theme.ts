import { defineStore } from 'pinia'

const colorThemes: Record<string, { primary: string; primaryLight: string; primaryDark: string }> = {
  indigo: { primary: '#6366f1', primaryLight: '#818cf8', primaryDark: '#4f46e5' },
  violet: { primary: '#8b5cf6', primaryLight: '#a78bfa', primaryDark: '#7c3aed' },
  cyan:   { primary: '#06b6d4', primaryLight: '#22d3ee', primaryDark: '#0891b2' },
  emerald:{ primary: '#10b981', primaryLight: '#34d399', primaryDark: '#059669' },
  rose:   { primary: '#f43f5e', primaryLight: '#fb7185', primaryDark: '#e11d48' },
  amber:  { primary: '#f59e0b', primaryLight: '#fbbf24', primaryDark: '#d97706' },
}

export const useThemeStore = defineStore('theme', () => {
  const colorTheme = ref('indigo')
  const themeMode = ref('dark')
  const isThemePanelOpen = ref(false)

  const applyTheme = (name: string) => {
    const t = colorThemes[name]
    if (!t || !import.meta.client) return
    document.documentElement.style.setProperty('--primary', t.primary)
    document.documentElement.style.setProperty('--primary-light', t.primaryLight)
    document.documentElement.style.setProperty('--primary-dark', t.primaryDark)
  }

  const initTheme = () => {
    if (!import.meta.client) return
    const savedColor = localStorage.getItem('colorTheme') || 'indigo'
    const savedMode = localStorage.getItem('themeMode') || 'dark'
    colorTheme.value = savedColor
    themeMode.value = savedMode
    applyTheme(savedColor)
    document.documentElement.setAttribute('data-theme', savedMode)
  }

  const setColorTheme = (name: string) => {
    colorTheme.value = name
    localStorage.setItem('colorTheme', name)
    applyTheme(name)
  }

  const toggleThemeMode = () => {
    themeMode.value = themeMode.value === 'dark' ? 'light' : 'dark'
    localStorage.setItem('themeMode', themeMode.value)
    document.documentElement.setAttribute('data-theme', themeMode.value)
  }

  const toggleThemePanel = () => { isThemePanelOpen.value = !isThemePanelOpen.value }
  const closeThemePanel = () => { isThemePanelOpen.value = false }

  return {
    colorTheme, themeMode, isThemePanelOpen, colorThemes,
    initTheme, setColorTheme, toggleThemeMode, toggleThemePanel, closeThemePanel,
  }
})
