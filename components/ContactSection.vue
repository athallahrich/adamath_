<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePortfolioStore } from '~/stores/portfolio'
import { computed } from 'vue'

const { locale, t } = useI18n()
const portfolioStore = usePortfolioStore()

const data = computed(() => portfolioStore.portfolioData?.[locale.value]?.contact || { links: [] })
const socialLinks = [
  {
    key: 'email',
    label: 'athallahrich@gmail.com',
    href: 'mailto:athallahrich@gmail.com',
    gradient: 'from-red-500 to-orange-500',
    external: false,
    icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/moch-adam-athallahrich-4858591a6',
    gradient: 'from-blue-600 to-blue-800',
    external: true,
    icon: `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  },
  {
    key: 'gitlab',
    label: '@athallahrich',
    href: 'https://gitlab.com/athallahrich',
    gradient: 'from-orange-500 to-red-500',
    external: true,
    icon: `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 01-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 014.82 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0118.6 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.51L23 13.45a.84.84 0 01-.35.94z"/></svg>`,
  },
  {
    key: 'instagram',
    label: '@adamath_',
    href: 'https://www.instagram.com/adamath_/',
    gradient: 'from-pink-500 to-purple-500',
    external: true,
    icon: `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
  },
]

const sectionRef = ref<HTMLElement | null>(null)
const visible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting) visible.value = true },
    { threshold: 0.1 }
  )
  if (sectionRef.value) observer.observe(sectionRef.value)
})
</script>

<template>
  <section id="contact" ref="sectionRef" class="section bg-transparent relative z-10 pb-32">
    <div class="container">
      <div class="text-center mb-20" :class="visible ? 'animate-[fadeInUp_0.7s_ease-out_both]' : 'opacity-0'">
        <h2 class="section-title gradient-text">{{ data.title }}</h2>
        <p class="section-subtitle">{{ data.subtitle }}</p>
      </div>

      <div class="max-w-4xl mx-auto">
        <div class="grid sm:grid-cols-2 gap-8">
          <a
            v-for="(link, idx) in data.links || socialLinks"
            :key="link.key || link.name"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            class="glass-strong rounded-[2rem] p-8 flex items-center gap-6 group glass-hover"
            :class="visible ? `animate-[fadeInUp_0.7s_${idx * 0.1 + 0.1}s_ease-out_both]` : 'opacity-0'"
          >
            <div
              class="w-16 h-16 rounded-2xl glass flex items-center justify-center text-[var(--text-primary)] group-hover:bg-[var(--primary)]/20 transition-all duration-300"
              v-html="link.icon"
            />
            <div class="flex-1">
              <p class="text-[var(--text-secondary)] text-xs font-bold uppercase tracking-widest mb-1">{{ data[link.key] || link.name }}</p>
              <p class="text-[var(--text-primary)] text-lg font-bold group-hover:gradient-text transition-colors truncate max-w-[180px]">
                {{ link.label || link.url }}
              </p>
            </div>
            <div class="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:translate-x-1 transition-all">
              <svg class="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </a>
        </div>

        <!-- Chat CTA -->
        <div class="mt-20 text-center" :class="visible ? 'animate-[fadeInUp_0.7s_0.5s_ease-out_both]' : 'opacity-0'">
          <div class="glass-strong rounded-[3rem] p-12 max-w-2xl mx-auto inline-block w-full">
             <h3 class="text-3xl font-black mb-4 text-[var(--text-primary)]">Let's build something amazing.</h3>
             <p class="text-[var(--text-secondary)] mb-10 max-w-md mx-auto">I'm currently available for freelance work and full-time opportunities.</p>
             <a href="mailto:athallahrich@gmail.com" class="btn-primary px-10 py-5 text-xl rounded-2xl hover:scale-105 shadow-2xl shadow-[var(--primary)]/20">
              <svg class="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {{ portfolioStore.portfolioData?.[locale]?.hero?.contact || t('hero.contact') }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
