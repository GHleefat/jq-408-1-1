## 1. 架构设计

```mermaid
graph TD
    A["浏览器"] --> B["React 应用层"]
    B --> C["状态管理 (useState/useReducer)"]
    B --> D["UI 组件层"]
    D --> E["顶部状态栏"]
    D --> F["数据详情弹窗"]
    D --> G["3D 场景容器"]
    G --> H["@react-three/fiber (R3F)"]
    H --> I["Three.js 渲染引擎"]
    C --> J["数据服务层"]
    J --> K["模拟数据生成器"]
    K --> L["定时刷新 (setInterval 60s)"]
```

## 2. 技术描述
- 前端：React@18 + Vite + TailwindCSS@3
- 3D渲染：three@0.160 + @react-three/fiber@8 + @react-three/drei@9
- 交互：@react-three/drei 的 OrbitControls
- 数据：前端 mock 模拟数据，无后端
- 构建工具：Vite@5

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 主页 - 3D堆肥箱可视化场景 |

## 4. 核心数据结构

### 4.1 堆肥箱状态类型定义
```typescript
interface CompostBinData {
  id: number;
  name: string;
  position: [number, number, number];
  temperature: number;  // 20-80°C
  humidity: number;     // 0-100%
  maturity: number;     // 0-100%
  lastUpdated: Date;
}
```

### 4.2 颜色映射规则
- 温度：20°C → #4FC3F7 (冷蓝) → 50°C → #FFB74D (暖黄) → 80°C → #E53935 (热红)
- 湿度：堆肥高度 0.1 → 1.0 倍箱体高度
- 成熟度：0% → 无粒子 → 100% → 大量蒸汽粒子

## 5. 文件结构
```
src/
├── components/
│   ├── CompostBin.tsx        # 单个堆肥箱3D组件
│   ├── SteamParticles.tsx    # 蒸汽粒子效果
│   ├── Scene.tsx             # 3D场景（光照、地面、相机）
│   ├── StatusBar.tsx         # 顶部状态栏
│   └── DetailModal.tsx       # 详情弹窗
├── hooks/
│   └── useCompostData.ts     # 数据模拟与定时刷新hook
├── utils/
│   └── colorMappings.ts      # 颜色映射工具函数
├── types/
│   └── index.ts              # TypeScript类型定义
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 性能优化
- 粒子系统使用 InstancedMesh 减少 draw call
- 状态更新使用 useFrame 做平滑插值动画，避免闪烁
- OrbitControls 启用 damping 提升手感
- 3D 模型尽量使用简单几何体（Box、Cylinder）
