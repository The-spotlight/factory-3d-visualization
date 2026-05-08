<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
    <header class="px-6 py-4 shadow-sm bg-white/80 backdrop-blur-sm border-b border-slate-200/60">
      <div class="flex items-center justify-between max-w-7xl mx-auto">
        <h1 class="text-xl font-semibold text-slate-800 tracking-tight">
          工厂 3D 可视化
        </h1>
        <span class="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
          3D Tiles 1.1 · Vue + Cesium
        </span>
      </div>
    </header>
    <main class="flex-1">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
</script>
