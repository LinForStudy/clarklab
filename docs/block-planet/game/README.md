# 方块星球 · 奇妙大陆

面向 PC 的原创单机体素沙盒，可玩开发版。Vue 3、TypeScript、Three.js、Pinia 和 Vite。运行时无需云服务，所有纹理和角色均由代码生成。

## 启动

使用 Node 22.19、pnpm 10 和支持 WebGL2 的桌面浏览器。建议启用硬件加速。

```powershell
Set-Location C:\06code\vibecoding\block-planet
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1 --port 5189 --strictPort
```

打开 http://127.0.0.1:5189/ 。安装依赖需网络或已有缓存。生产构建用 pnpm build，使用 pnpm exec vite preview 预览 dist。直接双击 HTML 会受模块及 Worker 加载限制。

## 第一次探险

点击创建新世界。可输入任意种子，输入“晨风”可复现测试地形。创造模式按 F 飞起来，空格升高，左 Shift 降低。探索模式采树干，按 E 合成木板、木棍和工作台，放置工作台后在附近打开背包制作镐。和平生存增加体力消耗，松开 Shift 恢复。按 M 查看周围 256 格范围和信标，靠近后按 R 激活。探索与和平生存每次激活需要一枚星晶。

| 按键 | 操作 |
| --- | --- |
| WASD、空格、左 Shift | 移动、跳跃或上浮、奔跑 |
| 鼠标、V | 环顾、切换视角。在设置中可调第三人称距离，默认 4.5 格，范围 2–7 格。 |
| 左键、右键 | 按住采集、放置 |
| 1–9、滚轮 | 选择快捷格 |
| E | 背包、合成、创造物品库 |
| 拖动、右键、Shift 点击 | 背包换位、拆分、快速移动 |
| G | 在动物附近喂食 |
| Esc、F3 | 暂停、调试信息 |

世界自动保存间隔 30 秒，暂停、保存返回、页面隐藏也会尝试写入。IndexedDB 按浏览器、协议、主机和端口隔离，换端口前请导出备份。支持压缩的浏览器生成 .planet.json.gz，否则生成 .planet.json。导入兼容 v1、v2 和 v3。导入会新建副本，清理网站数据会清除本地存档。

## 验证

```powershell
pnpm exec playwright install chromium
pnpm test
pnpm build
node tests/stream.mjs
$env:HARDWARE='1'
pnpm smoke
node tests/storage.mjs
node tests/journey.mjs
node tests/lights.mjs
node tests/navigation.mjs
node tests/performance.mjs
$env:TEST_AUTO='1'
node tests/performance.mjs
Remove-Item Env:TEST_AUTO
node tests/lifecycle.mjs
```

硬件测试适用于 Windows D3D11，未设置 HARDWARE 时采用无头浏览器默认渲染并允许 SwiftShader。测试使用独立临时浏览器上下文，占用 4278、4281、4283、4285、4286、4287、4289、4290 端口，生成 menu.png、world.png。以控制台输出的实际设备为准。

## 画质与帧率

默认使用原始分辨率。设置中选择自动画质后，持续低帧率会让三维画面依次降到 75%、50%，界面和视距不变。稳定后逐级恢复。按 F3 查看帧率和当前渲染比例。若希望始终保持清晰度，可选择固定档位。

performance.mjs 默认比较四组分辨率和阴影组合，并重复首组。TEST_AUTO 模式会人为延迟帧回调以验证降档，仅解除限帧后的数据用于测速。lifecycle.mjs 通过浏览器事件核对线程退出，内存数字来自主动回收后的主页面采样，不含显存。

## 实现与限制

引擎细节见 ARCHITECTURE.md。历史验收和后续工作见 TASKS.md。当前支持六种生态、八种动物、三种模式、五座信标与本地多世界。可手动摆放配方，靠近工作台使用 3×3 格。采集后靠近拾取，右键开门或存取木箱。夜间可用火把、灯笼和星光砖照亮周围，最多同时点亮附近四处，光线可能穿墙。尚无繁殖和流体模拟。软件渲染性能明显不足。