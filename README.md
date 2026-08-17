# ClarkLab

Clark 的个人工具与独立游戏门户。项目采用 Next.js App Router、TypeScript 和 Tailwind CSS，生产环境导出为纯静态文件。

## 本地运行

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。

## 构建

```bash
npm run lint
npm run build
```

构建结果位于 `out/`，可以直接上传到 Nginx 静态目录。

## 服务器部署

1. 将 `out/` 上传到 `/var/www/clarklab/releases/<版本号>/`。
2. 将 `/var/www/clarklab/current` 软链接指向新版本目录。
3. 复制 `deploy/nginx.conf` 到 Nginx 站点配置并修改域名。
4. 使用 Certbot 配置 HTTPS。
5. APK、Godot 安装包、视频和大型 H5 资源请使用对象存储/CDN，不要直接占用 3M 服务器带宽。

## 待补充资源

在 `data/site-config.ts` 和 `data/projects.ts` 中补充真实 GitHub、公众号、邮箱、在线体验、APK、二维码和下载地址。未配置链接时界面会明确显示“稍后补充”。