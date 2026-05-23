<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePortfolioStore } from '~/stores/portfolio'
import { computed } from 'vue'

const { locale } = useI18n()
const portfolioStore = usePortfolioStore()

const data = computed(() => portfolioStore.portfolioData?.[locale.value]?.projects || { items: [] })

const badgeClass: Record<string, string> = {
  'Web Application':    'from-blue-500 to-cyan-500',
  'Enterprise Solution':'from-purple-500 to-pink-500',
  'Mobile Application': 'from-green-500 to-emerald-500',
  'Aplikasi Web':       'from-blue-500 to-cyan-500',
  'Solusi Enterprise':  'from-purple-500 to-pink-500',
  'Aplikasi Mobile':    'from-green-500 to-emerald-500',
}

const sectionRef = ref<HTMLElement | null>(null)
const visible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting) visible.value = true },
    { threshold: 0.1 }
  )
  if (sectionRef.value) observer.observe(sectionRef.value)
})

const handleMouseMove = (e: MouseEvent) => {
  const card = e.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const cx = rect.width / 2, cy = rect.height / 2
  const rx = ((y - cy) / cy) * -10
  const ry = ((x - cx) / cx) * 10
  card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`
}
const handleMouseLeave = (e: MouseEvent) => {
  (e.currentTarget as HTMLElement).style.transform = ''
}
</script>

<template>
  <section id="projects" ref="sectionRef" class="section bg-transparent relative z-10">
    <div class="container">
      <div class="text-center mb-20" :class="visible ? 'animate-[fadeInUp_0.7s_ease-out_both]' : 'opacity-0'">
        <h2 class="section-title gradient-text">{{ data.title }}</h2>
        <p class="section-subtitle">{{ data.subtitle }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 pb-20" style="perspective: 1500px">
        <div
          v-for="(project, idx) in data.items"
          :key="project.title"
          class="glass-strong rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden group cursor-pointer text-center md:text-left flex flex-col justify-between"
          :class="[
            visible ? `animate-[fadeInUp_0.7s_${idx * 0.15 + 0.1}s_ease-out_both]` : 'opacity-0',
            idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
          ]"
          style="transform-style: preserve-3d; transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1)"
          @mousemove="handleMouseMove"
          @mouseleave="handleMouseLeave"
        >
          <div :class="idx === 0 ? 'md:flex md:gap-12 md:items-center' : ''">
            <div :class="idx === 0 ? 'md:flex-1' : ''">
              <!-- Colored glow shadow -->
              <div 
                class="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-tr opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"
                :class="project.type.includes('Enterprise') ? 'from-purple-500 to-pink-500' : project.type.includes('Mobile') ? 'from-green-500 to-emerald-500' : 'from-blue-500 to-cyan-500'"
              />

              <!-- Badge -->
              <div
                class="inline-flex glass px-4 py-1.5 rounded-full text-xs font-bold mb-6 text-[var(--text-primary)] border-white/20"
                style="transform: translateZ(40px)"
              >
                <span 
                  class="w-2 h-2 rounded-full mr-2 bg-gradient-to-r"
                  :class="project.type.includes('Enterprise') ? 'from-purple-500 to-pink-500' : project.type.includes('Mobile') ? 'from-green-500 to-emerald-500' : 'from-blue-500 to-cyan-500'"
                />
                {{ project.type }}
              </div>

              <h3 
                class="font-black mb-4 text-[var(--text-primary)] group-hover:gradient-text transition-colors" 
                :class="idx === 0 ? 'text-4xl md:text-6xl' : 'text-2xl md:text-3xl'"
                style="transform: translateZ(60px)"
              >
                {{ project.title }}
              </h3>

              <p 
                class="text-[var(--text-secondary)] mb-8 leading-relaxed" 
                :class="idx === 0 ? 'text-lg md:text-xl max-w-xl' : 'text-base'"
                style="transform: translateZ(30px)"
              >
                {{ project.description }}
              </p>
            </div>
            
            <div 
              class="flex flex-wrap gap-2 mb-2" 
              :class="idx === 0 ? 'md:flex-col md:w-fit md:justify-end' : 'justify-center'"
              style="transform: translateZ(20px)"
            >
              <span
                v-for="tech in project.tech"
                :key="tech"
                class="px-4 py-2 text-xs font-bold glass rounded-xl text-[var(--text-primary)]/80 hover:bg-[var(--primary)]/10 whitespace-nowrap"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}
</style>
