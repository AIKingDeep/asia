# 企业官网建设项目文档

## 项目概述

为智软科技（软件开发公司）创建的企业官网，服务于零售服务业（糕点店、足疗店、餐厅、菜市场等）。

## 技术栈

- 纯 HTML/CSS/JS
- 响应式设计
- 本地可直接浏览器打开
- Cloudflare Pages 使用 `npm run build` 输出 `dist/`

## 项目结构

```
/
├── index.html      # 首页
├── tech.html      # 技术对接页
├── cases.html     # 项目案例页
├── contact.html   # 联系我们页
├── css/
│   └── style.css  # 统一样式文件
├── js/
│   └── main.js    # 交互脚本
├── scripts/
│   └── build-static.mjs # Cloudflare Pages 静态构建脚本
├── _headers       # Cloudflare Pages 响应头配置
├── _redirects     # Cloudflare Pages 路由规则
├── wrangler.toml  # Wrangler/Pages 项目配置
└── docs/
    └── README.md  # 项目文档
```

## 页面内容

### 1. 首页 (index.html)

- 公司简介与核心优势
- 服务行业展示：糕点店、足疗店、餐厅、菜市场
- 合作伙伴展示：有赞云、金蝶云、畅捷通、微信支付、支付宝
- 统计数据：200+服务客户、98%满意度、5年经验
- CTA 引导联系

### 2. 技术对接页 (tech.html)

- 三大平台介绍：
  - 有赞云：微商城、会员系统、订单同步、库存管理
  - 金蝶星空云：财务系统、供应链、进销存
  - 畅捷通：用友T+、好会计、业务财务一体化
- API 接口能力说明
- 技术优势：高效对接、数据安全、稳定可靠、实时同步
- 对接流程：需求沟通→技术开发→联调测试→上线部署→培训交付→售后运维

### 3. 项目案例页 (cases.html)

- 9个行业案例展示
- 案例分类筛选：糕点店、足疗店、餐厅、菜市场
- 客户评价展示

### 4. 联系我们页 (contact.html)

- 在线留言表单
- 联系方式：电话、邮箱、地址
- 常见问题解答

## 主题定制

### Desert Rose 主题

应用 Desert Rose 主题后的配色方案：

| 元素 | 色值 |
|------|------|
| 主色 | #C9A9A6 (玫瑰粉) |
| 主色深 | #B88E8E |
| 副色 | #5D4E4A (暖褐色) |
| 强调色 | #D4A5A5 |
| 浅色背景 | #FAF6F3 |
| 灰色 | #8B7D7A |
| 浅灰背景 | #F5F0ED |
| 边框色 | #E8DFDA |

### CSS 变量定义

```css
:root {
    --primary: #C9A9A6;
    --primary-dark: #B88E8E;
    --secondary: #5D4E4A;
    --accent: #D4A5A5;
    --light: #FAF6F3;
    --gray: #8B7D7A;
    --light-gray: #F5F0ED;
    --border: #E8DFDA;
    --shadow: 0 4px 20px rgba(93, 78, 74, 0.1);
    --transition: all 0.3s ease;
}
```

## 功能特性

1. **响应式设计**：支持 PC 端和移动端浏览
2. **移动端菜单**： hamburger 菜单切换
3. **案例筛选**：按行业分类筛选案例
4. **表单提交**：联系表单验证和提交处理
5. **滚动动画**：卡片淡入效果

## 使用说明

1. 直接用浏览器打开 `index.html` 即可预览
2. 修改公司信息（名称、联系方式等）直接编辑 HTML 文件
3. 样式修改在 `css/style.css` 中进行
4. Cloudflare Pages 部署时使用：
   - Build command: `npm run build`
   - Build output directory: `dist`

## 后续优化建议

- [ ] 替换地图为真实百度/高德地图
- [ ] 添加真正的表单后端服务
- [ ] 优化 SEO 标签
- [ ] 添加网站统计代码
- [ ] 根据实际公司信息更新联系方式
