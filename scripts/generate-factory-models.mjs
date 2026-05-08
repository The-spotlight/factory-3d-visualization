#!/usr/bin/env node
/**
 * 生成工厂建筑 glb + b3dm 模型
 * 主厂房、屋顶、烟囱、侧翼车间、排气管道
 * 使用 glTF 2.0 多 mesh 结构，b3dm 供 Cesium 加载
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_DIR = path.join(__dirname, '../public/tilesets/FactoryWorkshop')

function boxVertices(width, height, depth) {
  const w2 = width / 2
  const h2 = height / 2
  const d2 = depth / 2
  return {
    positions: new Float32Array([
      -w2, -h2, d2, w2, -h2, d2, w2, h2, d2, -w2, h2, d2,
      w2, -h2, -d2, -w2, -h2, -d2, -w2, h2, -d2, w2, h2, -d2,
      w2, -h2, d2, w2, -h2, -d2, w2, h2, -d2, w2, h2, d2,
      -w2, -h2, -d2, -w2, -h2, d2, -w2, h2, d2, -w2, h2, -d2,
      -w2, h2, d2, w2, h2, d2, w2, h2, -d2, -w2, h2, -d2,
      -w2, -h2, -d2, -w2, -h2, d2, w2, -h2, d2, w2, -h2, -d2,
    ]),
    normals: new Float32Array([
      0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1,
      0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1,
      1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0,
      -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0,
      0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0,
      0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0,
    ]),
    indices: new Uint16Array([
      0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7,
      8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15,
      16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23,
    ]),
    min: [-w2, -h2, -d2],
    max: [w2, h2, d2],
  }
}

function buildFactoryGlb() {
  // 1. 主厂房 28×10×14 m（长×高×深）
  const main = boxVertices(28, 10, 14)
  // 2. 屋顶 30×1.5×16 m，架在主厂房上方
  const roof = boxVertices(30, 1.5, 16)
  // 3. 烟囱 3×8×3 m，立在屋顶一角
  const chimney = boxVertices(3, 8, 3)
  // 4. 侧翼车间 12×6×10 m，连接主厂房
  const wing = boxVertices(12, 6, 10)
  // 5. 排气管道（屋顶横管）8×1.5×1.5 m
  const duct = boxVertices(8, 1.5, 1.5)

  const parts = [
    { geo: main, material: [0.52, 0.54, 0.57, 1], translation: [0, 5, 0] },
    { geo: roof, material: [0.32, 0.35, 0.38, 1], translation: [0, 10.75, 0] },
    { geo: chimney, material: [0.42, 0.44, 0.46, 1], translation: [12, 14, 5] },
    { geo: wing, material: [0.56, 0.58, 0.61, 1], translation: [-14, 3, 2] },
    { geo: duct, material: [0.5, 0.5, 0.52, 1], translation: [-10, 11.5, -4] },
  ]

  const binChunks = []
  const accessors = []
  const bufferViews = []
  const meshes = []
  const nodes = []
  const materials = []

  let byteOffset = 0

  for (let i = 0; i < parts.length; i++) {
    const { geo, material, translation } = parts[i]
    const posLen = geo.positions.byteLength
    const normLen = geo.normals.byteLength
    const idxLen = geo.indices.byteLength

    binChunks.push(Buffer.from(geo.positions.buffer))
    binChunks.push(Buffer.from(geo.normals.buffer))
    binChunks.push(Buffer.from(geo.indices.buffer))

    const posOffset = byteOffset
    byteOffset += posLen
    const normOffset = byteOffset
    byteOffset += normLen
    const idxOffset = byteOffset
    byteOffset += idxLen

    const posView = bufferViews.length
    bufferViews.push({ buffer: 0, byteOffset: posOffset, byteLength: posLen, target: 34962 })
    const normView = bufferViews.length
    bufferViews.push({ buffer: 0, byteOffset: normOffset, byteLength: normLen, target: 34962 })
    const idxView = bufferViews.length
    bufferViews.push({ buffer: 0, byteOffset: idxOffset, byteLength: idxLen, target: 34963 })

    const posAcc = accessors.length
    accessors.push({
      bufferView: posView,
      componentType: 5126,
      count: 24,
      type: 'VEC3',
      min: geo.min,
      max: geo.max,
    })
    const normAcc = accessors.length
    accessors.push({
      bufferView: normView,
      componentType: 5126,
      count: 24,
      type: 'VEC3',
    })
    const idxAcc = accessors.length
    accessors.push({
      bufferView: idxView,
      componentType: 5123,
      count: 36,
      type: 'SCALAR',
    })

    materials.push({
      pbrMetallicRoughness: {
        baseColorFactor: material,
        metallicFactor: 0.15,
        roughnessFactor: 0.85,
      },
    })

    meshes.push({
      primitives: [{
        attributes: { POSITION: posAcc, NORMAL: normAcc },
        indices: idxAcc,
        material: i,
        mode: 4,
      }],
    })

    nodes.push({
      mesh: i,
      translation,
    })
  }

  const binBuffer = Buffer.concat(binChunks)
  const binLength = binBuffer.length
  const padding = (4 - (binLength % 4)) % 4
  const totalBinLength = binLength + padding

  const glb = {
    asset: { version: '2.0', generator: 'factory-builder' },
    scene: 0,
    scenes: [{ nodes: [0, 1, 2, 3, 4] }],
    nodes,
    meshes,
    materials,
    accessors,
    bufferViews,
    buffers: [{ byteLength: totalBinLength }],
  }

  const jsonStr = JSON.stringify(glb)
  const jsonPadding = (4 - (jsonStr.length % 4)) % 4
  const jsonChunk = jsonStr + ' '.repeat(jsonPadding)
  const jsonChunkLen = jsonChunk.length

  const totalLen = 12 + 8 + jsonChunkLen + 8 + totalBinLength
  const out = Buffer.alloc(totalLen)
  let o = 0
  out.writeUInt32LE(0x46546c67, o)
  o += 4
  out.writeUInt32LE(2, o)
  o += 4
  out.writeUInt32LE(totalLen, o)
  o += 4
  out.writeUInt32LE(jsonChunkLen, o)
  o += 4
  out.writeUInt32LE(0x4e4f534a, o)
  o += 4
  out.write(jsonChunk, o)
  o += jsonChunkLen
  out.writeUInt32LE(totalBinLength, o)
  o += 4
  out.writeUInt32LE(0x004e4942, o)
  o += 4
  binBuffer.copy(out, o)

  fs.writeFileSync(path.join(OUT_DIR, 'factory.glb'), out)
  console.log('Generated factory.glb (主厂房 + 屋顶 + 烟囱 + 侧翼 + 排气管道)')
  return out
}

function buildB3dm(glbBuffer) {
  const ftJson = JSON.stringify({ BATCH_LENGTH: 0 })
  const pad = (8 - ((28 + ftJson.length) % 8)) % 8
  const ftJsonPadded = ftJson + ' '.repeat(pad)
  const ftJsonLen = ftJsonPadded.length
  const ftBinLen = 0
  const btJsonLen = 0
  const btBinLen = 0
  const glbStart = 28 + ftJsonLen + ftBinLen + btJsonLen + btBinLen
  if (glbStart % 8 !== 0) {
    throw new Error('b3dm: glb must start on 8-byte boundary')
  }
  const byteLength = glbStart + glbBuffer.length
  const totalPadded = byteLength + ((8 - (byteLength % 8)) % 8)
  const out = Buffer.alloc(totalPadded)
  let o = 0
  out.write('b3dm', o)
  o += 4
  out.writeUInt32LE(1, o)
  o += 4
  out.writeUInt32LE(totalPadded, o)
  o += 4
  out.writeUInt32LE(ftJsonLen, o)
  o += 4
  out.writeUInt32LE(ftBinLen, o)
  o += 4
  out.writeUInt32LE(btJsonLen, o)
  o += 4
  out.writeUInt32LE(btBinLen, o)
  o += 4
  out.write(ftJsonPadded, o)
  o += ftJsonLen
  glbBuffer.copy(out, o)
  fs.writeFileSync(path.join(OUT_DIR, 'factory.b3dm'), out)
  console.log('Generated factory.b3dm (Cesium 兼容格式)')
}

fs.mkdirSync(OUT_DIR, { recursive: true })
const glb = buildFactoryGlb()
buildB3dm(glb)
console.log('Done.')
