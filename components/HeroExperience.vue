<template>
  <canvas
    ref="canvasRef"
    class="absolute inset-0 w-full h-full pointer-events-none z-0"
  />
</template>

<script setup>
const canvasRef = ref(null)

onMounted(async () => {
  const THREE = await import('three')
  const canvas = canvasRef.value
  if (!canvas) return

  // Scene, Camera, Renderer
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
  camera.position.set(0, 0, 5)

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(window.devicePixelRatio)
  renderer.setSize(canvas.clientWidth, canvas.clientHeight)
  renderer.setClearColor(0x000000, 0)

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
  scene.add(ambientLight)

  const pointLight1 = new THREE.PointLight(0x818cf8, 3, 20)
  pointLight1.position.set(4, 4, 4)
  scene.add(pointLight1)

  const pointLight2 = new THREE.PointLight(0xa855f7, 2, 20)
  pointLight2.position.set(-4, -2, 3)
  scene.add(pointLight2)

  const pointLight3 = new THREE.PointLight(0x06b6d4, 1.5, 20)
  pointLight3.position.set(0, -4, 2)
  scene.add(pointLight3)

  // Main crystal sphere
  const geo = new THREE.IcosahedronGeometry(1.8, 8)
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x818cf8,
    transparent: true,
    opacity: 0.18,
    roughness: 0.05,
    metalness: 0.1,
    wireframe: false,
    side: THREE.DoubleSide,
  })
  const sphere = new THREE.Mesh(geo, mat)
  scene.add(sphere)

  // Wireframe overlay
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x6366f1,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
  })
  const wire = new THREE.Mesh(geo, wireMat)
  scene.add(wire)

  // Floating orbs
  const orbGroup = new THREE.Group()
  const orbColors = [0x818cf8, 0xa855f7, 0x06b6d4, 0xf472b6]
  orbColors.forEach((color, i) => {
    const orbGeo = new THREE.SphereGeometry(0.08 + Math.random() * 0.08, 16, 16)
    const orbMat = new THREE.MeshPhysicalMaterial({ color, emissive: color, emissiveIntensity: 0.8, roughness: 0, metalness: 0.5 })
    const orb = new THREE.Mesh(orbGeo, orbMat)
    const angle = (i / orbColors.length) * Math.PI * 2
    orb.position.set(Math.cos(angle) * 2.5, Math.sin(angle) * 1.5, Math.sin(angle * 2) * 0.8)
    orbGroup.add(orb)
  })
  scene.add(orbGroup)

  // Mouse tracking
  const mouse = { x: 0, y: 0 }
  const targetRot = { x: 0, y: 0 }

  const onMouseMove = (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
  }
  window.addEventListener('mousemove', onMouseMove)

  // Resize
  const onResize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  window.addEventListener('resize', onResize)

  // Animation loop
  let frameId
  const clock = new THREE.Clock()
  const animate = () => {
    frameId = requestAnimationFrame(animate)
    const t = clock.getElapsedTime()

    // Smooth mouse follow
    targetRot.x += (mouse.y * 0.3 - targetRot.x) * 0.04
    targetRot.y += (mouse.x * 0.3 - targetRot.y) * 0.04

    sphere.rotation.x = targetRot.x + t * 0.08
    sphere.rotation.y = targetRot.y + t * 0.12
    wire.rotation.x = sphere.rotation.x
    wire.rotation.y = sphere.rotation.y

    // Orbiting particles
    orbGroup.rotation.y = t * 0.25
    orbGroup.rotation.x = Math.sin(t * 0.15) * 0.3

    // Camera gentle float
    camera.position.y = Math.sin(t * 0.3) * 0.15

    renderer.render(scene, camera)
  }
  animate()

  onUnmounted(() => {
    cancelAnimationFrame(frameId)
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('resize', onResize)
    renderer.dispose()
  })
})
</script>
