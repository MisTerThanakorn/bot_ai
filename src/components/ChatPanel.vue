<template>
  <div
    class="absolute bottom-16 w-full max-w-2xl mx-auto bg-black/40 backdrop-blur-md p-4 rounded-xl border border-cyan-500/60 shadow-[0_0_20px_rgba(0,255,255,0.3)]"
  >
    <div class="max-h-72 overflow-y-auto space-y-2">
      <div
        v-for="(msg, i) in messages"
        :key="i"
        class="p-2"
        :class="msg.from === 'user' ? 'text-right text-white' : 'text-left text-cyan-300'"
      >
        {{ msg.text }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  messages: Array
})
</script>
