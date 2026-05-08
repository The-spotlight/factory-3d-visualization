# 工厂 3D 可视化

基于 Vue 3 + Vite + Cesium 构建的**工厂 3D 可视化**应用（Prompt：新建一个工厂），支持加载 3D Tiles 1.1 格式的厂区、车间、设备等模型，用于工厂场景的数字化展示与运维。内置工厂建筑示例，非通用模型加载器。

## 🛠 技术栈

- **Frontend**: Vue 3 + Vite + Cesium + Tailwind CSS
- **3D Tiles**: 支持 3D Tiles 1.0 与 1.1 格式模型加载

## 🚀 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:3237

## 🐳 Docker 启动

1. 确保 Docker Desktop 已启动
2. 在根目录执行：`docker compose up --build`
3. 等待容器启动完成

## 🔗 服务地址

- **Frontend**: http://localhost:3237

## 📦 工厂场景模型

### 内置示例

| 场景 | 说明 |
| --- | --- |
| **工厂示例** | 工厂建筑，3D Tiles 1.1。推荐使用 [Derelict Soviet Factory Room](https://sketchfab.com/3d-models/derelict-soviet-factory-room-c9590868edff4631b60b0dc33404e7b9)（见 `public/tilesets/FactoryWorkshop/REFERENCE.md`） |

点击左侧面板对应按钮即可加载。使用 Sketchfab 模型：下载 glb → 放入 `FactoryWorkshop/` 为 `derelict-factory.glb` → 运行 `npm run use-sketchfab-model`。

### 自定义工厂模型

在左侧面板输入自有工厂/厂区 `tileset.json` 的完整 URL，点击「加载模型」。

### Cesium Ion（可选）

在 [Cesium Ion](https://cesium.com/ion/tokens) 创建 Token 后，可输入 Asset ID 加载厂区模型。
