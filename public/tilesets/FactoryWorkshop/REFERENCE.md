# 工厂模型参考

## 推荐：Derelict Soviet Factory Room

**废弃苏联工厂车间** - 3D 扫描真实工厂室内场景，约 96k 三角面。

- 链接: https://sketchfab.com/3d-models/derelict-soviet-factory-room-c9590868edff4631b60b0dc33404e7b9
- 作者: Abandoned Scans
- 格式: glTF/GLB

### 使用步骤

1. 登录 [Sketchfab](https://sketchfab.com)
2. 打开上述链接，点击 **Download 3D Model**
3. 选择 **glTF** 或 **GLB** 格式下载
4. 解压 ZIP，将 `scene.glb` 重命名为 `derelict-factory.glb`
5. 放入本目录 `public/tilesets/FactoryWorkshop/`
6. 运行: `npm run use-sketchfab-model`

完成后点击「工厂示例」即可加载该模型。

---

## 其他来源

### Poly Pizza（低模，CC 协议）
- **Factory** https://poly.pizza/m/fCiJW5Qdgbf
- **Factory** https://poly.pizza/m/3mmIBtmmkkW
- **Factory** https://poly.pizza/m/fiTYyyiZXqF

### Sketchfab
- **factory-hall** https://sketchfab.com/3d-models/factory-hall-4f0f092379cc4ea7b3dac0e158726457
- **Industrial Buildings Set** https://sketchfab.com/3d-models/industrial-buildings-set-low-poly-models-e0b0d0342be24e6c923319991a2a4d3d

### Poly Haven
- **Modular Factory Facade** https://polyhaven.com/a/modular_factory_facade

---

## 使用自定义模型

将下载的 glb 放入本目录后运行:

```bash
npm run use-sketchfab-model path/to/your-model.glb
```

输出 `factory.b3dm` 将替换当前工厂示例。
