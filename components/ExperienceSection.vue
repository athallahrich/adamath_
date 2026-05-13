<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t, tm } = useI18n()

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
  <section id="experience" ref="sectionRef" class="section gradient-bg">
    <div class="container">
      <div class="text-center mb-16" :class="visible ? 'animate-[fadeInUp_0.7s_ease-out_both]' : 'opacity-0'">
        <h2 class="section-title gradient-text">{{ t('experience.title') }}</h2>
        <p class="section-subtitle">{{ t('experience.subtitle') }}</p>
      </div>

      <!-- Timeline -->
      <div class="relative">
        <!-- Center line (desktop) -->
        <div class="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[var(--glass-border)] -translate-x-1/2" />

        <div class="space-y-12 lg:space-y-24">
          <div
            v-for="(exp, idx) in (tm('experience.items') as any[])"
            :key="exp.company"
            class="flex items-center gap-8"
            :class="[idx % 2 === 0 ? 'lg:flex-row-reverse' : '', visible ? `animate-[fadeInUp_0.7s_${idx * 0.2 + 0.1}s_ease-out_both]` : 'opacity-0']"
          >
            <!-- Card -->
            <div class="flex-1 text-center">
              <div class="glass-strong rounded-2xl p-6 md:p-8 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                <div class="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div class="inline-flex px-4 py-2 rounded-full bg-[var(--primary)]/20 text-[var(--primary-light)] text-sm font-semibold mb-4">
                  📅 {{ exp.period }}
                </div>

                <h3 class="text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-2">{{ exp.company }}</h3>
                <p class="text-[var(--primary-light)] font-semibold mb-4">{{ exp.role }}</p>
                <p class="text-[var(--text-secondary)] mb-4 leading-relaxed">{{ exp.description }}</p>

                <ul class="space-y-2 text-center">
                  <li
                    v-for="(ach, i) in exp.achievements"
                    :key="i"
                    class="flex items-start gap-2 text-[var(--text-secondary)] justify-center"
                  >
                    <span class="text-[var(--primary)] mt-1.5 flex-shrink-0">▹</span>
                    <span class="text-left">{{ ach }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Dot -->
            <div class="hidden lg:flex flex-col items-center">
              <div class="w-5 h-5 rounded-full bg-[var(--primary)] glow relative z-10" />
            </div>

            <!-- Spacer -->
            <div class="hidden lg:block flex-1" />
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
