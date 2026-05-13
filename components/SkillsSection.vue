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
  <section id="skills" ref="sectionRef" class="section gradient-bg">
    <div class="container">
      <div class="text-center mb-12" :class="visible ? 'animate-[fadeInUp_0.7s_ease-out_both]' : 'opacity-0'">
        <h2 class="section-title gradient-text">{{ t('skills.title') }}</h2>
        <p class="section-subtitle">{{ t('skills.subtitle') }}</p>
      </div>

      <!-- Marquee -->
      <div class="overflow-hidden -mx-6 md:-mx-12 mb-16">
        <div class="marquee-track flex gap-4" style="width: max-content">
          <div
            v-for="(skill, i) in marqueeItems"
            :key="`m-${i}`"
            class="glass rounded-2xl px-6 py-4 flex items-center gap-3 min-w-max cursor-default hover:scale-110 hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all duration-300"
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
          class="glass-strong rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300"
          :class="visible ? `animate-[fadeInUp_0.7s_${idx * 0.1 + 0.2}s_ease-out_both]` : 'opacity-0'"
        >
          <h3 class="text-lg font-bold text-[var(--primary-light)] mb-4 capitalize">
            {{ t(`skills.categories.${category}`) }}
          </h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in skills"
              :key="skill.name"
              class="px-3 py-1.5 text-sm bg-[var(--text-primary)]/5 rounded-lg border border-[var(--glass-border)] text-[var(--text-primary)]/80"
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
