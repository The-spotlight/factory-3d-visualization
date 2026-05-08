# 工厂示例

## 推荐：Derelict Soviet Factory Room（Sketchfab）

废弃苏联工厂车间 3D 扫描模型，真实工业场景。

1. 下载: https://sketchfab.com/3d-models/derelict-soviet-factory-room-c9590868edff4631b60b0dc33404e7b9  
2. 登录 Sketchfab → Download → glTF/GLB  
3. 解压后将 `scene.glb` 重命名为 `derelict-factory.glb` 放入本目录  
4. 运行: `npm run use-sketchfab-model`

## 内置程序化模型

若未使用 Sketchfab 模型，运行 `npm run generate-factory` 生成简易工厂（主厂房+屋顶+烟囱+侧翼+排气管道）。

- `tileset.json` - 瓦片集
- `factory.b3dm` - 工厂模型（Cesium 加载）
- `REFERENCE.md` - 更多模型来源
