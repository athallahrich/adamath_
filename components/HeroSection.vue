<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t, tm } = useI18n()

const displayText = ref('')
const roleIndex = ref(0)
const isDeleting = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

const typewriter = () => {
  const roles = tm('hero.roles') as string[]
  const current = roles[roleIndex.value]
  if (!isDeleting.value) {
    displayText.value = current.slice(0, displayText.value.length + 1)
    if (displayText.value.length === current.length) {
      timer = setTimeout(() => { isDeleting.value = true; tick() }, 2000)
      return
    }
  } else {
    displayText.value = current.slice(0, displayText.value.length - 1)
    if (displayText.value.length === 0) {
      isDeleting.value = false
      roleIndex.value = (roleIndex.value + 1) % roles.length
    }
  }
  tick()
}

const tick = () => {
  timer = setTimeout(typewriter, isDeleting.value ? 50 : 100)
}

onMounted(() => tick())
onUnmounted(() => { if (timer) clearTimeout(timer) })
</script>

<template>
  <section id="home" class="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
    <!-- Animated blobs -->
    <div class="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl bg-[var(--primary)] animate-float pointer-events-none" />
    <div class="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl bg-purple-500 pointer-events-none" style="animation: float 10s ease-in-out infinite alternate" />

    <div class="container relative z-10">
      <div class="text-center max-w-4xl mx-auto flex flex-col items-center">

        <!-- Profile photo -->
        <div class="mb-8 hero-photo">
          <img
            src="/images/profile.jpeg"
            alt="Moch. Adam Athallahrich"
            class="w-36 h-36 rounded-full object-cover object-top border-4 border-[var(--primary)] shadow-[0_0_30px_rgba(99,102,241,0.4),0_20px_50px_rgba(0,0,0,0.5)]"
          >
        </div>

        <!-- Greeting -->
        <p class="text-lg md:text-xl text-[var(--text-secondary)] mb-4 hero-fade-1">
          {{ t('hero.greeting') }}
        </p>

        <!-- Name -->
        <h1 class="text-5xl md:text-7xl lg:text-8xl font-black mb-6 gradient-text hero-fade-2">
          {{ t('hero.name') }}
        </h1>

        <!-- Typewriter -->
        <div class="h-16 mb-8 flex items-center justify-center hero-fade-3">
          <span class="text-2xl md:text-4xl font-semibold text-[var(--primary-light)]">
            {{ displayText }}
            <span class="inline-block w-1 h-8 md:h-10 bg-[var(--primary)] ml-1 cursor-blink" />
          </span>
        </div>

        <!-- Description -->
        <p class="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-12 leading-relaxed hero-fade-4">
          {{ t('hero.description') }}
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center hero-fade-5">
          <a href="#projects" class="btn-primary text-lg">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
            {{ t('hero.cta') }}
          </a>
          <a href="#contact" class="btn-outline text-lg">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {{ t('hero.contact') }}
          </a>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg class="w-6 h-10 text-[var(--text-secondary)]" fill="none" viewBox="0 0 24 40">
            <rect x="1" y="1" width="22" height="38" rx="11" stroke="currentColor" stroke-width="2" />
            <circle cx="12" cy="12" r="4" fill="var(--primary)" class="animate-pulse" />
          </svg>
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
@keyframes fadeInDown {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-15px); }
}

.hero-photo {
  animation: fadeInDown 0.8s ease-out both;
}
.hero-fade-1 {
  animation: fadeInUp 0.8s 0.2s ease-out both;
}
.hero-fade-2 {
  animation: fadeInUp 0.8s 0.4s ease-out both;
}
.hero-fade-3 {
  animation: fadeInUp 0.8s 0.6s ease-out both;
}
.hero-fade-4 {
  animation: fadeInUp 0.8s 0.8s ease-out both;
}
.hero-fade-5 {
  animation: fadeInUp 0.8s 1s ease-out both;
}
</style>
