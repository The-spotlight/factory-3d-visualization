<template>
  <div ref="containerRef" class="absolute inset-0 w-full h-full" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'

const containerRef = ref(null)
let viewer = null

onMounted(() => {
  initViewer()
})

onUnmounted(() => {
  if (viewer && !viewer.isDestroyed()) {
    viewer.destroy()
    viewer = null
  }
})

const initViewer = () => {
  const { Ion } = Cesium

  viewer = new Cesium.Viewer(containerRef.value, {
    terrain: Cesium.Terrain.fromWorldTerrain(),
    baseLayerPicker: true,
    geocoder: false,
    homeButton: true,
    sceneModePicker: true,
    timeline: false,
    navigationHelpButton: true,
    fullscreenButton: true,
    animation: false,
    vrButton: false,
    creditContainer: document.createElement('div'),
  })

  viewer.scene.globe.depthTestAgainstTerrain = true
  viewer.scene.globe.enableLighting = true

  const defaultToken = import.meta.env.VITE_CESIUM_ION_TOKEN
  if (defaultToken) {
    Ion.defaultAccessToken = defaultToken
  }

  window.__cesiumViewer = viewer
}

const loadTilesetFromUrl = async (url, options = {}) => {
  const v = window.__cesiumViewer
  if (!v) return null

  const isLocalSample = url.includes('/tilesets/')
  const modelMatrix = isLocalSample
    ? Cesium.Transforms.eastNorthUpToFixedFrame(
        Cesium.Cartesian3.fromDegrees(-75.1652, 39.9526, 200)
      )
    : undefined

  const tileset = await Cesium.Cesium3DTileset.fromUrl(url, {
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 512,
    ...(modelMatrix && { modelMatrix }),
    ...options,
  })

  v.scene.primitives.add(tileset)
  v.zoomTo(tileset)

  return tileset
}

const loadTilesetFromIon = async (assetId, accessToken) => {
  const v = window.__cesiumViewer
  if (!v) return null

  const tileset = await Cesium.Cesium3DTileset.fromIonAssetId(assetId, {
    accessToken: accessToken || import.meta.env.VITE_CESIUM_ION_TOKEN,
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 512,
  })

  v.scene.primitives.add(tileset)
  v.zoomTo(tileset)

  return tileset
}

const clearTilesets = async () => {
  const v = window.__cesiumViewer
  if (!v) return

  const primitives = v.scene.primitives
  const count = primitives.length
  for (let i = count - 1; i >= 0; i--) {
    const p = primitives.get(i)
    if (p instanceof Cesium.Cesium3DTileset) {
      primitives.remove(p)
    }
  }
}

defineExpose({
  loadTilesetFromUrl,
  loadTilesetFromIon,
  clearTilesets,
})
</script>
