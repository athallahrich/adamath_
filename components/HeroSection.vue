<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import gsap from 'gsap'
import { usePortfolioStore } from '~/stores/portfolio'
import { computed, watch } from 'vue'

const { locale } = useI18n()
const portfolioStore = usePortfolioStore()
const data = computed(() => portfolioStore.portfolioData?.[locale.value]?.hero || {})

const displayText = ref('')
const roleIndex = ref(0)
const isDeleting = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null

const typewriter = () => {
  const roles = data.value.roles || ['Developer']
  const current = roles[roleIndex.value] || ''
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

watch(data, () => {
  roleIndex.value = 0
  displayText.value = ''
  isDeleting.value = false
}, { deep: true })

onMounted(() => {
  if (data.value.roles) {
    tick()
  }
  
  // GSAP Entry
  gsap.from('.hero-el', {
    y: 50,
    opacity: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: 'expo.out',
    delay: 0.5
  })
})
onUnmounted(() => { if (timer) clearTimeout(timer) })
</script>

<template>
  <section id="home" class="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-20 bg-transparent z-10">
    <ClientOnly>
      <HeroExperience />
    </ClientOnly>
    
    <div class="container relative">
        <div class="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-8 w-full max-w-6xl mx-auto">
          
          <!-- Left: Photo Card -->
          <div class="hero-el w-full max-w-sm lg:w-[400px] bg-white rounded-[2rem] p-4 flex flex-col relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.3)] shrink-0">
            <!-- decorative corners (like the image) -->
            <div class="absolute top-8 left-8 w-4 h-4 border-t-2 border-l-2 border-indigo-100 rounded-tl-sm pointer-events-none z-20"></div>
            <div class="absolute top-8 right-8 w-4 h-4 border-t-2 border-r-2 border-indigo-100 rounded-tr-sm pointer-events-none z-20"></div>
            <div class="absolute bottom-8 left-8 w-4 h-4 border-b-2 border-l-2 border-indigo-100 rounded-bl-sm pointer-events-none z-20"></div>
            <div class="absolute bottom-8 right-8 w-4 h-4 border-b-2 border-r-2 border-indigo-100 rounded-br-sm pointer-events-none z-20"></div>
            
            <img
              src="/images/profile.jpeg"
              alt="Moch. Adam Athallahrich"
              class="w-full h-[350px] md:h-[450px] lg:h-[500px] object-cover object-top rounded-2xl relative z-10"
            >
          </div>

          <!-- Right: Info Card -->
          <div class="hero-el flex-1 w-full bg-[#111827]/50 rounded-[2rem] p-8 md:p-12 border border-white/5 flex flex-col justify-center shadow-[0_0_40px_rgba(0,0,0,0.3)]">
            
            <!-- Greeting -->
            <p class="text-[var(--primary-light)] tracking-widest text-sm md:text-base font-bold uppercase mb-4">
              {{ data.greeting }}
            </p>

            <!-- Name -->
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-black mb-4 text-white leading-[1.1] tracking-tight">
              <span class="gradient-text">{{ data.name }}</span>
            </h1>

            <!-- Typewriter -->
            <div class="mb-8 font-semibold text-lg md:text-xl text-gray-300 flex items-center h-8">
              {{ displayText }}<span class="inline-block w-0.5 h-6 bg-[var(--primary)] ml-1 animate-pulse" />
            </div>
            
            <!-- Description -->
            <p class="text-gray-400/90 leading-relaxed mb-10 text-base md:text-lg max-w-2xl">
              {{ data.description }}
            </p>

          </div>
        </div>

        <!-- CTA Buttons & Scroll Indicator -->
        <div class="mt-10 flex flex-col items-center gap-1">
          <!-- Scroll indicator -->
          <div class="animate-bounce">
            <svg class="w-6 h-10 text-[var(--text-secondary)]" fill="none" viewBox="0 0 24 40">
              <rect x="1" y="1" width="22" height="38" rx="11" stroke="currentColor" stroke-width="2" />
              <circle cx="12" cy="12" r="4" fill="var(--primary)" class="animate-pulse" />
            </svg>
          </div>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-6 justify-center hero-el">
            <a href="#projects" class="btn-primary text-lg md:text-xl px-10 py-4 rounded-2xl shadow-xl shadow-[var(--primary)]/30 group flex items-center gap-2">
              <svg class="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
              {{ data.cta }}
            </a>
            <a href="#contact" class="glass px-10 py-4 text-lg md:text-xl font-bold rounded-2xl flex items-center gap-2 hover:bg-white/10 transition-all">
              <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {{ data.contact }}
            </a>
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
