<template>
  <div 
    class="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-[var(--primary)] pointer-events-none z-[9999] mix-blend-difference transition-transform duration-100 ease-out hidden md:block"
    :style="{ transform: `translate3d(${cursorPos.x - 16}px, ${cursorPos.y - 16}px, 0) scale(${isHovering ? 2.5 : 1})`, opacity: isMoving ? 1 : 0 }"
  />
  <div 
    class="fixed top-0 left-0 w-2 h-2 bg-[var(--primary)] rounded-full pointer-events-none z-[9999] transition-transform duration-300 ease-out hidden md:block"
    :style="{ transform: `translate3d(${cursorPos.x - 4}px, ${cursorPos.y - 4}px, 0)` }"
  />
</template>

<script setup>
const cursorPos = ref({ x: 0, y: 0 })
const isHovering = ref(false)
const isMoving = ref(false)
let hideTimeout = null

const updateCursor = (e) => {
  cursorPos.value = { x: e.clientX, y: e.clientY }
  isMoving.value = true
  
  if (hideTimeout) clearTimeout(hideTimeout)
  hideTimeout = setTimeout(() => {
    // isMoving.value = false
  }, 2000)
}

const handleHover = (e) => {
  const target = e.target
  const isInteractive = target.closest('a, button, .cursor-pointer, input, textarea')
  isHovering.value = !!isInteractive
}

onMounted(() => {
  window.addEventListener('mousemove', updateCursor)
  window.addEventListener('mouseover', handleHover)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', updateCursor)
  window.removeEventListener('mouseover', handleHover)
})
</script>
