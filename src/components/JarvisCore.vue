<template>
  <div class="relative flex items-center justify-center">
    
    <!-- Outer glow -->
    <div
      class="w-80 h-80 rounded-full border border-cyan-400/40 shadow-[0_0_40px_20px_rgba(0,255,255,0.2)] animate-ping"
    ></div>

    <!-- Middle ring -->
    <div
      class="absolute w-52 h-52 rounded-full border-4 border-cyan-300/60 animate-spin-slow"
    ></div>

    <!-- Inner core -->
    <div
      class="absolute w-24 h-24 rounded-full bg-cyan-400 shadow-[0_0_60px_30px_#00eaff] animate-pulse"
    ></div>
  </div>
</template>

<style scoped>
@keyframes spin-slow {
  100% { transform: rotate(360deg); }
}
.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}
</style>
