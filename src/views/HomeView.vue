<template>
  <div class="relative w-full h-[calc(100vh-73px)]">
    <CesiumViewer ref="viewerRef" />
    <TilesetPanel
      :loading="loading"
      :error="error"
      @load-tileset="handleLoadTileset"
      @clear-tileset="handleClearTileset"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CesiumViewer from '../components/CesiumViewer.vue'
import TilesetPanel from '../components/TilesetPanel.vue'

const viewerRef = ref(null)
const loading = ref(false)
const error = ref(null)

const handleLoadTileset = async (payload) => {
  const { url, ionToken, ionAssetId } = payload
  loading.value = true
  error.value = null

  try {
    const viewer = viewerRef.value
    if (!viewer) {
      throw new Error('Cesium Viewer 未就绪')
    }

    await viewer.clearTilesets()

    if (ionAssetId) {
      await viewer.loadTilesetFromIon(parseInt(ionAssetId, 10), ionToken)
    } else if (url) {
      await viewer.loadTilesetFromUrl(url)
    } else {
      throw new Error('请输入 Tileset URL 或 Ion Asset ID')
    }
  } catch (e) {
    error.value = e?.message || '加载失败，请检查 URL 或 Token'
  } finally {
    loading.value = false
  }
}

const handleClearTileset = async () => {
  loading.value = true
  error.value = null
  try {
    const viewer = viewerRef.value
    if (viewer) {
      await viewer.clearTilesets()
    }
  } finally {
    loading.value = false
  }
}
</script>
