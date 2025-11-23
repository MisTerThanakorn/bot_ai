<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden">
    <div
      v-for="p in particles"
      :key="p.id"
      class="absolute rounded-full bg-emerald-300/50 blur-[2px] animate-float"
      :style="{
        left: p.x + '%',
        top: p.y + '%',
        width: p.size + 'px',
        height: p.size + 'px',
        animationDelay: p.delay + 's',
        animationDuration: p.duration + 's',
        opacity: p.opacity
      }"
    />
  </div>
</template>

<script setup lang="ts">
const particles = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1 + Math.random() * 4,
  delay: Math.random() * 4,
  duration: 6 + Math.random() * 12,
  opacity: 0.1 + Math.random() * 0.35
}));
</script>

<style scoped>
@keyframes floatUp {
  0% { transform: translateY(30px); opacity: 0; }
  25% { opacity: 1; }
  100% { transform: translateY(-120px); opacity: 0; }
}

.animate-float {
  animation: floatUp linear infinite;
}
</style>
