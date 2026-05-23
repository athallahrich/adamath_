<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { usePortfolioStore } from '~/stores/portfolio'
import { computed } from 'vue'

const { locale } = useI18n()
const portfolioStore = usePortfolioStore()

const data = computed(() => portfolioStore.portfolioData?.[locale.value]?.experience || { items: [] })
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
  <section id="experience" ref="sectionRef" class="section bg-transparent relative z-10">
    <div class="container">
      <div class="text-center mb-24" :class="visible ? 'animate-[fadeInUp_0.7s_ease-out_both]' : 'opacity-0'">
        <h2 class="section-title gradient-text">{{ data.title }}</h2>
        <p class="section-subtitle">{{ data.subtitle }}</p>
      </div>

      <!-- Timeline -->
      <div class="relative">
        <!-- Center line (desktop) -->
        <div class="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--glass-border)] to-transparent -translate-x-1/2" />

        <div class="space-y-16 lg:space-y-32">
          <div
            v-for="(exp, idx) in data.items"
            :key="exp.company"
            class="flex items-center gap-12"
            :class="[idx % 2 === 0 ? 'lg:flex-row-reverse' : '', visible ? `animate-[fadeInUp_0.7s_${idx * 0.2 + 0.1}s_ease-out_both]` : 'opacity-0']"
          >
            <!-- Card -->
            <div class="flex-1">
              <div class="glass-strong rounded-[2.5rem] p-10 glass-hover group">
                <!-- Date floating badge -->
                <div class="flex justify-between items-start mb-6">
                  <h3 class="text-2xl md:text-3xl font-black text-[var(--text-primary)]">{{ exp.company }}</h3>
                  <div class="px-4 py-1.5 glass rounded-full text-xs font-bold text-[var(--primary-light)]">
                    {{ exp.period }}
                  </div>
                </div>
                
                <h4 class="text-lg font-bold text-[var(--primary-light)] mb-6 flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full bg-[var(--primary)]" />
                  {{ exp.role }}
                </h4>
                
                <p class="text-[var(--text-secondary)] mb-8 leading-relaxed text-base">{{ exp.description }}</p>

                <div class="grid sm:grid-cols-2 gap-4">
                  <div
                    v-for="(ach, i) in exp.achievements"
                    :key="i"
                    class="flex items-start gap-3 p-4 rounded-2xl glass text-[var(--text-secondary)] text-sm leading-relaxed"
                  >
                    <span class="text-[var(--primary)] mt-1 font-bold">✓</span>
                    <span>{{ ach }}</span>
                  </div>
                </div>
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
