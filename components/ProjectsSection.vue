<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t, tm } = useI18n()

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
  <section id="projects" ref="sectionRef" class="section">
    <div class="container">
      <div class="text-center mb-12" :class="visible ? 'animate-[fadeInUp_0.7s_ease-out_both]' : 'opacity-0'">
        <h2 class="section-title gradient-text">{{ t('projects.title') }}</h2>
        <p class="section-subtitle">{{ t('projects.subtitle') }}</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style="perspective: 1000px">
        <div
          v-for="(project, idx) in (tm('projects.items') as any[])"
          :key="project.title"
          class="glass-strong rounded-3xl p-8 relative overflow-hidden group cursor-pointer text-center"
          style="transform-style: preserve-3d; transition: transform 0.3s ease, box-shadow 0.3s ease"
          :class="visible ? `animate-[fadeInUp_0.7s_${idx * 0.15 + 0.1}s_ease-out_both]` : 'opacity-0'"
          @mousemove="handleMouseMove"
          @mouseleave="handleMouseLeave"
        >
          <!-- Hover glow -->
          <div class="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <!-- Badge -->
          <div
            :class="`inline-flex px-4 py-1.5 rounded-full text-sm font-semibold mb-4 bg-gradient-to-r ${badgeClass[project.type] ?? 'from-gray-500 to-gray-600'} text-white`"
            style="transform: translateZ(40px)"
          >
            {{ project.type }}
          </div>

          <h3 class="text-2xl font-bold mb-3 text-[var(--text-primary)] group-hover:text-[var(--primary-light)] transition-colors" style="transform: translateZ(60px)">
            {{ project.title }}
          </h3>

          <p class="text-[var(--text-secondary)] mb-6 leading-relaxed" style="transform: translateZ(30px)">
            {{ project.description }}
          </p>

          <div class="flex flex-wrap gap-2 mb-2 justify-center" style="transform: translateZ(20px)">
            <span
              v-for="tech in project.tech"
              :key="tech"
              class="px-3 py-1 text-sm rounded-lg bg-[var(--primary)]/20 text-[var(--primary-light)] border border-[var(--primary)]/30"
            >
              {{ tech }}
            </span>
          </div>

          <!-- Deco -->
          <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-[var(--primary)]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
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
