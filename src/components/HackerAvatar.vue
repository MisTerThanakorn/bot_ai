<template>
  <div
    class="relative w-[850px] max-w-[94vw] mx-auto select-none"
    @mousemove="onMove"
    @mouseleave="resetTilt"
  >
    <!-- AVATAR WRAPPER -->
    <div
      class="relative w-full rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(0,255,120,0.25)]
             transition-transform duration-200 ease-out bg-black"
      :style="avatarStyle"
    >
      <!-- Main Image -->
      <img
        src="../img/hacker-avatar3.png"
        class="w-full object-contain pointer-events-none brightness-[1.1] contrast-[1.25]"
        draggable="false"
      />

      <!-- HOLOGRAM GLITCH LAYER -->
      <img
        src="../img/hacker-avatar3.png"
        class="absolute inset-0 opacity-30 glitch-layer pointer-events-none"
        draggable="false"
      />

      <!-- EYES -->
      <div
        class="absolute w-12 h-12 rounded-full bg-red-500/80 shadow-[0_0_35px_rgba(255,0,0,0.85)]
               animate-eye -translate-x-1/2 -translate-y-1/2"
        style="top: 33%; left: 47.5%;"
      />
      <div
        class="absolute w-12 h-12 rounded-full bg-red-500/80 shadow-[0_0_35px_rgba(255,0,0,0.85)]
               animate-eye -translate-x-1/2 -translate-y-1/2"
        style="top: 33%; left: 52.5%;"
      />

      <!-- WAVEFORM SCREEN -->
      <div
        class="absolute rounded-xl border border-emerald-400/60
               bg-black/80 shadow-[0_0_40px_rgba(16,185,129,0.9)]
               overflow-hidden backdrop-blur-sm flex items-end justify-center"
        style="top: 54.8%; left: 50%; width: 350px; height: 110px; transform: translate(-50%, -50%);"
      >
        <!-- baseline -->
        <div class="absolute w-full h-[2px] bg-emerald-300/20 top-[50%]"></div>

        <!-- waveform -->
        <div class="absolute inset-x-4 h-full flex items-center justify-between">
          <div
            v-for="(h, i) in randomHeights"
            :key="i"
            class="w-[4px] bg-emerald-300 rounded-sm"
            :style="{
              height: `${8 + h * volume * 90}px`,
              opacity: 0.4 + volume * 0.6,
              transition: 'height 60ms linear, opacity 60ms linear'
            }"
          ></div>
        </div>

        <!-- scanline -->
        <div
          v-if="isTalking"
          class="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-300/25 to-transparent animate-scan"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, defineProps } from "vue";

const props = defineProps<{
  volume: number;
  isTalking: boolean;
}>();

// waveform randomness
const randomHeights = reactive(Array.from({ length: 40 }, () => Math.random()));

// 3D tilt
const tiltX = reactive({ value: 0 });
const tiltY = reactive({ value: 0 });

function onMove(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;

  tiltX.value = -y * 8;
  tiltY.value = x * 10;
}

function resetTilt() {
  tiltX.value = 0;
  tiltY.value = 0;
}

const avatarStyle = computed(() => ({
  transform: `perspective(1100px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg) scale(1.02)`
}));
</script>

<style scoped>
@keyframes scan {
  0% { transform: translateX(-130%); }
  50% { transform: translateX(130%); }
  100% { transform: translateX(-130%); }
}
.animate-scan {
  animation: scan 1s linear infinite;
}

@keyframes eyePulse {
  0%   { opacity: 0.7; transform: scale(0.9); }
  50%  { opacity: 1;   transform: scale(1.1); }
  100% { opacity: 0.7; transform: scale(0.9); }
}
.animate-eye {
  animation: eyePulse 2s ease-in-out infinite;
}

@keyframes glitch {
  0% { clip-path: inset(0 0 0 0); transform: translate(0,0); opacity: 0.2; }
  10% { clip-path: inset(10% 0 70% 0); transform: translate(-3px,1px); opacity: 0.4; }
  12% { clip-path: inset(50% 0 20% 0); transform: translate(2px,-2px); opacity: 0.4; }
  15% { clip-path: inset(0 0 0 0); opacity: 0.2; }
  60% { opacity: 0.2; }
  62% { clip-path: inset(30% 0 40% 0); transform: translate(2px,2px); opacity: 0.35; }
  65% { opacity: 0.2; }
}
.glitch-layer {
  animation: glitch 3s infinite;
  mix-blend-mode: screen;
}
</style>
