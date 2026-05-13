<script setup lang="ts">
useHead({
  title: 'Moch. Adam Athallahrich - Portfolio',
  meta: [
    { name: 'description', content: 'Portfolio of Moch. Adam Athallahrich - Software Engineer & Front-End Developer based in Malang, Indonesia.' },
  ],
})
</script>

<template>
  <div class="relative">
    <!-- Background decoration -->
    <div class="fixed inset-0 bg-[var(--bg-main)] -z-10 transition-colors duration-300" />

    <NavBar />
    <LanguageToggle />

    <main>
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </main>

    <FooterSection />
    <ThemeCustomizer />
  </div>
</template>
