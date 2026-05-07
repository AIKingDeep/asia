# 智软科技官网

这是一个纯 HTML/CSS/JS 静态官网，已整理为适合 Cloudflare Pages 部署的结构。

## 本地开发

直接打开 `index.html` 可以预览页面；如果需要模拟线上根路径资源引用，建议启动一个静态服务器：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

## Cloudflare Pages 部署

推荐使用 Cloudflare Pages 连接仓库部署：

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: 留空

构建脚本会把线上需要的 HTML、CSS、JS、`_headers`、`_redirects` 和 `robots.txt` 复制到 `dist/`，避免把 `mcp-server`、`.opencode`、文档和本地依赖目录发布到公网。

也可以使用 Wrangler 手动部署：

```bash
npm run build
npx wrangler pages deploy dist
```

`wrangler.toml` 已配置：

```toml
name = "zhiruan-static-site"
compatibility_date = "2026-05-06"
pages_build_output_dir = "./dist"
```

首次部署前建议把 `name` 改成你的 Cloudflare Pages 项目名。

## Cloudflare 配置文件

- `_headers`：设置基础安全响应头，并为 `/css/*`、`/js/*` 配置长期缓存。
- `_redirects`：支持 `/tech`、`/cases`、`/contact` 这类短路径访问，并把 `/index.html` 301 到 `/`。
- `.gitignore`：忽略 `dist/`、`node_modules/`、`.wrangler/` 和 `.DS_Store`。

## 项目结构

```text
/
├── index.html
├── tech.html
├── cases.html
├── contact.html
├── css/style.css
├── js/main.js
├── scripts/build-static.mjs
├── _headers
├── _redirects
├── robots.txt
├── wrangler.toml
└── mcp-server/      # 本地实验服务，不会进入 Cloudflare 静态发布目录
```

## 注意事项

联系表单目前是前端提示和本地日志，不会保存数据。上线后如果需要真实收集线索，可以接 Cloudflare Pages Functions、第三方表单服务或自有后端接口。
