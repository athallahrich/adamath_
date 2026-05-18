<template>
  <div class="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    <div class="absolute inset-0 bg-[#030305]" />

    <!-- Animated Blobs -->
    <div class="blob blob-1" />
    <div class="blob blob-2" />
    <div class="blob blob-3" />
    <div class="blob blob-4" />

    <!-- Noise Texture Overlay -->
    <div class="noise-overlay" />
  </div>
</template>

<script setup>
// No reactive state needed
</script>

<style scoped>
.blob {
  position: absolute;
  width: 55vw;
  height: 55vw;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.18;
}

.blob-1 {
  background: var(--primary, #6366f1);
  top: -15%;
  left: -15%;
  animation: blobMove1 22s infinite alternate ease-in-out;
}

.blob-2 {
  background: #8b5cf6;
  bottom: -15%;
  right: -15%;
  animation: blobMove2 28s infinite alternate ease-in-out;
  animation-delay: -7s;
}

.blob-3 {
  background: #06b6d4;
  top: 35%;
  right: 5%;
  width: 40vw;
  height: 40vw;
  animation: blobMove3 32s infinite alternate ease-in-out;
  animation-delay: -12s;
}

.blob-4 {
  background: #f43f5e;
  bottom: 15%;
  left: 5%;
  width: 35vw;
  height: 35vw;
  animation: blobMove4 25s infinite alternate ease-in-out;
  animation-delay: -18s;
}

.noise-overlay {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
  opacity: 0.04;
  mix-blend-mode: overlay;
  pointer-events: none;
}

@keyframes blobMove1 {
  0%   { transform: translate(0, 0) scale(1); }
  33%  { transform: translate(15%, 12%) scale(1.08); }
  66%  { transform: translate(-8%, 20%) scale(0.94); }
  100% { transform: translate(5%, -10%) scale(1.04); }
}

@keyframes blobMove2 {
  0%   { transform: translate(0, 0) scale(1); }
  33%  { transform: translate(-18%, -15%) scale(1.1); }
  66%  { transform: translate(10%, -25%) scale(0.92); }
  100% { transform: translate(-5%, 8%) scale(1.06); }
}

@keyframes blobMove3 {
  0%   { transform: translate(0, 0) scale(1); }
  50%  { transform: translate(-15%, 10%) scale(1.12); }
  100% { transform: translate(8%, -8%) scale(0.9); }
}

@keyframes blobMove4 {
  0%   { transform: translate(0, 0) scale(1); }
  50%  { transform: translate(12%, -12%) scale(1.08); }
  100% { transform: translate(-6%, 16%) scale(0.95); }
}
</style>
