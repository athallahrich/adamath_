<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const skillsData = {
  languages: [
    { name: 'JavaScript', icon: '⚡' }, { name: 'PHP', icon: '🐘' },
    { name: 'Java', icon: '☕' }, { name: 'HTML', icon: '🌐' }, { name: 'CSS', icon: '🎨' },
  ],
  frameworks: [
    { name: 'Vue.js', icon: '💚' }, { name: 'Nuxt.js', icon: '💎' },
    { name: 'React', icon: '⚛️' }, { name: 'jQuery', icon: '📜' },
    { name: 'CodeIgniter', icon: '🔥' }, { name: 'Flutter', icon: '🦋' },
  ],
  styling: [
    { name: 'Tailwind CSS', icon: '🌊' }, { name: 'Bootstrap', icon: '🅱️' },
    { name: 'Bulma', icon: '🎯' }, { name: 'Buefy', icon: '🍃' }, { name: 'Material UI', icon: '🎪' },
  ],
  tools: [
    { name: 'Git', icon: '📦' }, { name: 'Node.js', icon: '🟢' }, { name: 'XML', icon: '📱' },
  ],
}

const allSkills = Object.values(skillsData).flat()
const marqueeItems = [...allSkills, ...allSkills]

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
  <section id="skills" ref="sectionRef" class="section bg-transparent relative z-10">
    <div class="container">
      <div class="text-center mb-12" :class="visible ? 'animate-[fadeInUp_0.7s_ease-out_both]' : 'opacity-0'">
        <h2 class="section-title gradient-text">{{ t('skills.title') }}</h2>
        <p class="section-subtitle">{{ t('skills.subtitle') }}</p>
      </div>

      <!-- Marquee -->
      <div class="overflow-hidden -mx-6 md:-mx-12 mb-16 relative">
        <!-- Masking fades for the marquee edges -->
        <div class="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#030305] to-transparent z-10 pointer-events-none" />
        <div class="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#030305] to-transparent z-10 pointer-events-none" />
        
        <div class="marquee-track flex gap-4" style="width: max-content">
          <div
            v-for="(skill, i) in marqueeItems"
            :key="`m-${i}`"
            class="glass rounded-2xl px-6 py-4 flex items-center gap-3 min-w-max cursor-default glass-hover"
          >
            <span class="text-2xl">{{ skill.icon }}</span>
            <span class="font-semibold text-[var(--text-primary)]">{{ skill.name }}</span>
          </div>
        </div>
      </div>

      <!-- Categories -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(skills, category, idx) in skillsData"
          :key="category"
          class="glass-strong rounded-3xl p-8 glass-hover"
          :class="visible ? `animate-[fadeInUp_0.7s_${idx * 0.1 + 0.2}s_ease-out_both]` : 'opacity-0'"
        >
          <div class="flex items-center gap-3 mb-6">
            <div class="w-2 h-8 bg-gradient-to-b from-[var(--primary)] to-transparent rounded-full" />
            <h3 class="text-xl font-bold text-[var(--text-primary)] capitalize">
              {{ t(`skills.categories.${category}`) }}
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in skills"
              :key="skill.name"
              class="px-3 py-1.5 text-sm glass rounded-xl text-[var(--text-primary)]/90 hover:bg-[var(--primary)]/20 transition-colors cursor-default"
            >
              {{ skill.icon }} {{ skill.name }}
            </span>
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
