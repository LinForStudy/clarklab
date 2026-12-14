# 熄灯层 · After the Hum

《熄灯层》是一款单人第一人称后室逃生游戏。你从一间泛黄的办公室出发，利用熄灯后出现的脚印寻找暗门。黑暗里待得越久，身后的脚步声就越近。

主线从 Level 0 到 Level 8，途经废弃办公楼、酒店、深海和岩洞。首页的「选择层级」可直接进入各关，也能试玩零食室和霓虹迷宫等分支。

- [在线试玩](https://clarklab.cn/after-the-hum/)
- [公众号文章 · 游戏玩法与 AI 开发过程](./熄灯层-公众号.md)
- [75 秒游戏介绍视频 · MP4 下载](./熄灯层-玩法与AI开发.mp4?raw=true)

## 怎么玩

第一次玩可以从 Level 0 开始。按住空格熄灯，沿荧光脚印找路。脚步声靠近时松开空格，让灯重新亮起来。脚印指向墙面时，靠近后再熄灯，试着穿过暗门。穿过三道暗门后，找到电梯即可离开这一层。

| 电脑操作 | 功能 |
| --- | --- |
| W / A / S / D | 移动 |
| 按住鼠标拖动 | 转动视角 |
| 按住空格 / 松开空格 | 熄灯 / 恢复照明 |
| Shift | 奔跑 |
| Esc | 暂停 |

手机建议横屏，左侧摇杆移动，右侧滑动转动视角，按住屏幕上的「熄灯」按钮关灯。首页可以勾选「舒缓模式」或「减少晃动」。

## 下载源码并运行

1. [下载仓库 ZIP](https://github.com/LinForStudy/clarklab/archive/refs/heads/main.zip)，或在仓库首页使用 **Code → Download ZIP**。
2. 解压后进入 `docs/after-the-hum/game/`，保留 `index.html` 和 `world-120.js` 在同一目录。
3. 用支持 WebGL 的浏览器打开 `index.html`，点击首页的开始按钮。游戏是静态网页，可以直接打开，无需安装 npm 依赖或运行构建命令。

也可以使用 Git 克隆仓库。

```powershell
git clone https://github.com/LinForStudy/clarklab.git
Set-Location clarklab/docs/after-the-hum/game
Start-Process index.html
```

[浏览游戏源码](./game/)
