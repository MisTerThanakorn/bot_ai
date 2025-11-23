<template>
  <div class="relative flex items-center justify-center">

    <!-- Outer Glow -->
    <div class="absolute w-[450px] h-[450px] rounded-full bg-cyan-500/10 blur-[180px]"></div>

    <!-- Head Shape (dark, transparent) -->
    <svg
      class="relative w-[300px] h-[360px]"
      viewBox="0 0 300 380"
      fill="none"
    >
      <!-- Head dark silhouette -->
      <path
        d="M150 20 C230 60, 270 120, 270 190
           C270 260, 220 330, 150 360
           C80 330, 30 260, 30 190
           C30 120, 70 60, 150 20 Z"
        fill="rgba(0,0,0,0.65)"
        class="shadow-[0_0_40px_rgba(0,255,255,0.15)]"
      />

      <!-- Wireframe contour -->
      <path
        d="M150 20 C230 60, 270 120, 270 190
           C270 260, 220 330, 150 360
           C80 330, 30 260, 30 190
           C30 120, 70 60, 150 20 Z"
        stroke="rgba(0,255,255,0.5)"
        stroke-width="2"
      />

      <!-- Horizontal Mesh -->
      <g stroke="rgba(0,255,255,0.25)" stroke-width="1">
        <line x1="60" y1="120" x2="240" y2="120" />
        <line x1="50" y1="160" x2="250" y2="160" />
        <line x1="45" y1="200" x2="255" y2="200" />
        <line x1="55" y1="240" x2="245" y2="240" />
      </g>

      <!-- Eyes -->
      <circle cx="120" cy="155" r="14" fill="#0A0A0A" class="shadow-[0_0_10px_black]" />
      <circle cx="180" cy="155" r="14" fill="#0A0A0A" class="shadow-[0_0_10px_black]" />

      <!-- Pupil (glow) -->
      <circle
        cx="120" cy="155" r="5"
        :class="isTalking ? 'fill-cyan-200' : 'fill-cyan-400'"
        class="drop-shadow-[0_0_8px_cyan]"
      />
      <circle
        cx="180" cy="155" r="5"
        :class="isTalking ? 'fill-cyan-200' : 'fill-cyan-400'"
        class="drop-shadow-[0_0_8px_cyan]"
      />

      <!-- Mouth: digital reactive bar -->
      <rect
        x="120" y="220" width="60"
        :height="8 + (volume * 25)"
        rx="4"
        class="fill-cyan-300/80 drop-shadow-[0_0_8px_cyan] transition-all duration-50"
      />
    </svg>

    <!-- Scanline -->
    <div
      class="absolute inset-0 bg-gradient-to-b
             from-transparent via-cyan-300/10 to-transparent
             animate-scan pointer-events-none">
    </div>

  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";

const props = defineProps<{
  volume: number;
  isTalking: boolean;
}>();
</script>

<style scoped>
@keyframes scan {
  0% { transform: translateY(-140%); }
  50% { transform: translateY(140%); }
  100% { transform: translateY(-140%); }
}
.animate-scan {
  animation: scan 3s linear infinite;
}
</style>
