# ustb-social-practice-web

北京科技大学 2026 赴乌拉特中旗四义堂村乡村振兴社会实践团宣传展示网页

## 页面结构

| 页面 | 说明 |
|------|------|
| [index.html](index.html) | 首页：英雄区、数据看板、四大板块入口、乌梁素海专题入口、近期行程、实践成果、地图、团队与二维码 |
| [fieldwork.html](fieldwork.html) | 田野足迹：葵花地、红薯地、西瓜分瓜、西瓜装运、大圣村、DAY2 与中期复盘 |
| [interview.html](interview.html) | 基层访谈完整纪实（6 类群体） |
| [survey.html](survey.html) | 实地产业调研（入户调查、果园、辣椒基地） |
| [visit.html](visit.html) | 乡村场馆参观（村史馆、乡村振兴主题馆） |
| [lake.html](lake.html) | 乌梁素海生态观察（水面、芦苇、候鸟、流域治理与团队反思） |

## 技术栈

- 纯 HTML + CSS + 原生 JavaScript
- Bootstrap 5.3（CDN）
- Font Awesome 6.4 图标库
- Google Fonts 思源黑体（Noto Sans SC）

## 设计系统

- 主色：北科大蓝 `#0047AB`
- 辅色：草原绿 `#2E8B57`、沙漠金 `#D4A458`、落日橙 `#E8744A`
- 自定义缓动曲线（emil-design-eng）：`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`

## 资源目录

```
assets/
├── css/style.css           # 主题样式（设计系统 + 交互）
├── js/main.js              # 交互脚本（灯箱、动画、回到顶部、目录高亮）
└── images/
    ├── interview/          # 访谈照片
    ├── survey/             # 调研照片
    ├── visit/              # 场馆照片
    ├── fieldwork/          # 田野足迹照片（WebP 压缩）
    ├── update/             # 从 App 分类素材中精选的新增行程照片
    ├── qrcode/             # 宣传二维码（抖音/B站/微信/小红书）
    └── logo.webp           # 团队 Logo
```

## App 分类素材更新

本轮迭代保留旧版的北科蓝、玻璃导航、圆角卡片和渐变 Hero 风格，新增中期讨论、辣椒合作社追访与乌梁素海生态观察。精选图片默认从 `D:\ustb-social-practice-app\images` 生成：

```powershell
python scripts\curate_app_images.py
```

脚本不会修改 App 原图，只输出经过人工筛选、尺寸压缩后的 WebP 文件至 `assets/images/update/`。

## 待完善事项

- [ ] 团队成员姓名、角色、照片（`index.html` 团队区）
- [ ] 调研报告 / 数据成果 / 短视频 内容填充（首页预留模块）
- [ ] 发布前再次核对团队成员信息、二维码有效性与公开资料链接

the web used for social practice
