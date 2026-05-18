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
    <MeshBackground />
    <ClientOnly>
      <CustomCursor />
    </ClientOnly>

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
