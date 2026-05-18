<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const isScrolled = ref(false)
const isMobileOpen = ref(false)

const navItems = [
  { key: 'home', href: '#home' },
  { key: 'skills', href: '#skills' },
  { key: 'projects', href: '#projects' },
  { key: 'experience', href: '#experience' },
  { key: 'contact', href: '#contact' },
]

const handleScroll = () => { isScrolled.value = window.scrollY > 50 }

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 pt-4',
      isScrolled ? 'md:pt-4' : 'pt-6',
    ]"
  >
    <div 
      :class="[
        'container mx-auto px-6 py-4 flex items-center justify-between transition-all duration-500',
        isScrolled ? 'glass rounded-full max-w-5xl shadow-2xl' : 'bg-transparent',
      ]"
    >
      <a href="#home" class="text-2xl font-black gradient-text hover:scale-105 transition-transform">MA</a>

      <!-- Desktop -->
      <div class="hidden md:flex items-center gap-8">
        <a
          v-for="item in navItems"
          :key="item.key"
          :href="item.href"
          class="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors font-medium hover:-translate-y-0.5 transform duration-200"
        >
          {{ t(`nav.${item.key}`) }}
        </a>
      </div>

      <!-- Mobile toggle -->
      <button class="md:hidden text-[var(--text-primary)] p-2" @click="isMobileOpen = !isMobileOpen">
        <svg v-if="!isMobileOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="fade">
      <div v-if="isMobileOpen" class="md:hidden glass mt-4 mx-4 rounded-2xl p-6">
        <div class="flex flex-col gap-4">
          <a
            v-for="item in navItems"
            :key="item.key"
            :href="item.href"
            class="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors font-medium py-2"
            @click="isMobileOpen = false"
          >
            {{ t(`nav.${item.key}`) }}
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>
