#!/usr/bin/env node
/**
 * 将 Sketchfab 下载的 glb 转为 b3dm 供 Cesium 加载
 * 用法: npm run use-sketchfab-model [glb路径]
 * 默认: public/tilesets/FactoryWorkshop/derelict-factory.glb
 *
 * 下载 Derelict Soviet Factory Room:
 * https://sketchfab.com/3d-models/derelict-soviet-factory-room-c9590868edff4631b60b0dc33404e7b9
 * 登录后点击 Download → 选择 glTF/GLB → 解压得到 scene.glb，重命名为 derelict-factory.glb
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_DIR = path.join(__dirname, '../public/tilesets/FactoryWorkshop')
const DEFAULT_GLB = path.join(OUT_DIR, 'derelict-factory.glb')

function glbToB3dm(glbBuffer, outPath) {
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
  fs.writeFileSync(outPath, out)
}

const glbPath = process.argv[2] || DEFAULT_GLB
const resolved = path.resolve(process.cwd(), glbPath)

if (!fs.existsSync(resolved)) {
  console.error('错误: 找不到 glb 文件:', resolved)
  console.error('')
  console.error('请先下载 Derelict Soviet Factory Room:')
  console.error('  https://sketchfab.com/3d-models/derelict-soviet-factory-room-c9590868edff4631b60b0dc33404e7b9')
  console.error('')
  console.error('步骤:')
  console.error('  1. 登录 Sketchfab')
  console.error('  2. 点击 Download → 选择 glTF 或 GLB')
  console.error('  3. 解压 ZIP，将 scene.glb 重命名为 derelict-factory.glb')
  console.error('  4. 放入:', OUT_DIR)
  console.error('  5. 运行: npm run use-sketchfab-model')
  process.exit(1)
}

const glb = fs.readFileSync(resolved)
if (glb.length < 12 || glb.toString('utf8', 0, 4) !== 'glTF') {
  console.error('错误: 不是有效的 GLB 文件')
  process.exit(1)
}

function getGlbBounds(glbBuffer) {
  const jsonLen = glbBuffer.readUInt32LE(12)
  const json = JSON.parse(glbBuffer.toString('utf8', 20, 20 + jsonLen))
  const acc = json.accessors || []
  let minX = Infinity, minY = Infinity, minZ = Infinity
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity
  acc.forEach((a) => {
    if (a.min && a.type === 'VEC3') {
      minX = Math.min(minX, a.min[0])
      minY = Math.min(minY, a.min[1])
      minZ = Math.min(minZ, a.min[2])
      maxX = Math.max(maxX, a.max[0])
      maxY = Math.max(maxY, a.max[1])
      maxZ = Math.max(maxZ, a.max[2])
    }
  })
  const cx = (minX + maxX) / 2
  const cy = (minY + maxY) / 2
  const cz = (minZ + maxZ) / 2
  const hx = (maxX - minX) / 2
  const hy = (maxY - minY) / 2
  const hz = (maxZ - minZ) / 2
  return { cx, cy, cz, hx, hy, hz }
}

function updateTilesetBounds(bounds) {
  const tilesetPath = path.join(OUT_DIR, 'tileset.json')
  const tileset = JSON.parse(fs.readFileSync(tilesetPath, 'utf8'))
  const { cx, cy, cz, hx, hy, hz } = bounds
  tileset.root.boundingVolume = {
    box: [cx, cy, cz, hx, 0, 0, 0, hy, 0, 0, 0, hz],
  }
  fs.writeFileSync(tilesetPath, JSON.stringify(tileset, null, 2))
}

fs.mkdirSync(OUT_DIR, { recursive: true })
glbToB3dm(glb, path.join(OUT_DIR, 'factory.b3dm'))
const bounds = getGlbBounds(glb)
updateTilesetBounds(bounds)
console.log('已生成 factory.b3dm，已更新 tileset 包围盒')
console.log('模型来源: Derelict Soviet Factory Room by Abandoned Scans (Sketchfab)')
