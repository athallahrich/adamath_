<script setup lang="ts">
import { useThemeStore } from '~/stores/theme'

const themeStore = useThemeStore()

const themeColors = [
  { name: 'indigo',  color: '#6366f1', label: 'Indigo' },
  { name: 'violet',  color: '#8b5cf6', label: 'Violet' },
  { name: 'cyan',    color: '#06b6d4', label: 'Cyan' },
  { name: 'emerald', color: '#10b981', label: 'Emerald' },
  { name: 'rose',    color: '#f43f5e', label: 'Rose' },
  { name: 'amber',   color: '#f59e0b', label: 'Amber' },
]
</script>

<template>
  <div class="fixed bottom-6 right-6 z-50">
    <Transition name="scale">
      <div v-if="themeStore.isThemePanelOpen" class="glass-strong rounded-2xl p-5 mb-3 w-64">
        <div class="flex justify-between items-center mb-4">
          <h4 class="text-[var(--text-primary)] font-semibold">Appearance</h4>
          <button
            class="px-3 py-1.5 rounded-lg bg-[var(--bg-main)] border border-[var(--glass-border)] text-[var(--text-primary)] text-sm font-medium hover:scale-105 transition-transform"
            @click="themeStore.toggleThemeMode"
          >
            {{ themeStore.themeMode === 'dark' ? '🌙 Dark' : '☀️ Light' }}
          </button>
        </div>
        <h4 class="text-[var(--text-primary)] font-semibold mb-3 text-sm">Primary Color</h4>
        <div class="flex gap-3 flex-wrap">
          <button
            v-for="tc in themeColors"
            :key="tc.name"
            :title="tc.label"
            :style="{ backgroundColor: tc.color }"
            :class="[
              'w-9 h-9 rounded-full cursor-pointer transition-all duration-200 hover:scale-110',
              themeStore.colorTheme === tc.name ? 'ring-2 ring-offset-2 ring-white scale-110' : '',
            ]"
            @click="themeStore.setColorTheme(tc.name)"
          />
        </div>
      </div>
    </Transition>

    <button
      class="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--primary-dark)] flex items-center justify-center shadow-[0_8px_32px_rgba(99,102,241,0.4)] hover:scale-110 transition-all duration-300"
      :style="{ transform: themeStore.isThemePanelOpen ? 'rotate(180deg) scale(1.1)' : '' }"
      @click="themeStore.toggleThemePanel"
    >
      <svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    </button>
  </div>
</template>
