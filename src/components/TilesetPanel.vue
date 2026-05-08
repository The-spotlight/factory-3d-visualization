<template>
  <div
    class="absolute left-4 top-4 z-10 w-80 rounded-xl bg-white/95 backdrop-blur-md shadow-card border border-slate-200/60 overflow-hidden"
  >
    <div class="px-4 py-3 border-b border-slate-100 bg-gradient-to-r from-primary-50 to-white">
      <h2 class="text-sm font-semibold text-slate-700">加载工厂 3D 模型</h2>
    </div>
    <div class="p-4 space-y-4">
      <div>
        <label class="block text-xs font-medium text-slate-600 mb-1.5">工厂场景</label>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="preset in presets"
            :key="preset.id"
            @click="loadPreset(preset)"
            class="px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-100 hover:bg-primary-100 hover:text-primary-700 text-slate-600 transition-colors"
          >
            {{ preset.label }}
          </button>
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-600 mb-1.5">工厂 tileset.json URL</label>
        <input
          v-model="tilesetUrl"
          type="text"
          placeholder="工厂 tileset.json 的 URL"
          class="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 outline-none transition-all"
        />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-600 mb-1.5">Cesium Ion Token (可选)</label>
        <input
          v-model="ionToken"
          type="password"
          placeholder="用于加载 Ion 资产"
          class="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 outline-none transition-all"
        />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-600 mb-1.5">或 Ion Asset ID</label>
        <input
          v-model="ionAssetId"
          type="text"
          placeholder="如: 96188"
          class="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 outline-none transition-all"
        />
      </div>
      <div v-if="error" class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
        {{ error }}
      </div>
      <div class="flex gap-2">
        <button
          @click="handleLoad"
          :disabled="loading"
          class="flex-1 px-4 py-2 text-sm font-medium text-white bg-primary-500 rounded-lg hover:bg-primary-600 active:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow"
        >
          {{ loading ? '加载中...' : '加载模型' }}
        </button>
        <button
          @click="handleClear"
          class="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 active:bg-slate-300 transition-all"
        >
          清除
        </button>
      </div>
      <div class="text-xs text-slate-500 space-y-1">
        <p>支持 3D Tiles 1.0/1.1 格式的工厂、厂区、车间模型。</p>
        <p class="text-primary-600 font-medium">场景说明：</p>
        <p><strong>工厂示例</strong>：主厂房、屋顶、烟囱、侧翼、排气管道，点击加载。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  loading: Boolean,
  error: String,
})

const emit = defineEmits(['load-tileset', 'clear-tileset'])

const tilesetUrl = ref('')
const ionToken = ref('')
const ionAssetId = ref('')

const presets = [
  {
    id: 'factory',
    label: '工厂示例',
    url: '/tilesets/FactoryWorkshop/tileset.json',
  },
]

const loadPreset = (preset) => {
  tilesetUrl.value = preset.url
  ionAssetId.value = ''
  emit('load-tileset', {
    url: preset.url,
    ionToken: '',
    ionAssetId: '',
  })
}

const handleLoad = () => {
  emit('load-tileset', {
    url: tilesetUrl.value?.trim() || '',
    ionToken: ionToken.value?.trim() || '',
    ionAssetId: ionAssetId.value?.trim() || '',
  })
}

const handleClear = () => {
  emit('clear-tileset')
}
</script>
