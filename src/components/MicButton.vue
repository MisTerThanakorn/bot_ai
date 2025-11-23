<template>
  <button
    @click="handleClick"
    class="relative px-6 py-3 rounded-full border border-cyan-400/70
           bg-slate-950/80 hover:bg-cyan-500/10
           shadow-[0_0_20px_rgba(34,211,238,0.7)]
           flex items-center gap-2 transition-all"
  >
    <span class="text-lg">🎤</span>
    <span class="text-xs tracking-[0.25em] uppercase">
      {{ isListening ? 'Listening...' : 'Activate' }}
    </span>
    <span
      v-if="isListening"
      class="absolute inset-0 rounded-full border border-cyan-300/40 animate-ping"
    ></span>
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{ isListening: boolean }>();
const emit = defineEmits(["toggle"]);

function handleClick() {
  emit("toggle");
}
</script>
