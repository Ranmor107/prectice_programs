# 鹿耘河套 · 乡村纪实数字作品

北京科技大学 2026 年赴内蒙古巴彦淖尔社会实践小队的田野纪实网站。作品从四义堂村的土地、人物、产业与村史出发，延伸至乌梁素海湿地生态观察。

## 在线版本结构

本仓库包含两套相互独立、均可由 GitHub Pages 直接访问的静态网站：

| 入口 | 版本 | 说明 |
| --- | --- | --- |
| [index.html](index.html) | 纪实新版 | 仓库主页，采用长篇乡村纪实叙事与地域化视觉系统 |
| [classic/index.html](classic/index.html) | 经典版 | 保留北科蓝、卡片式信息展示与原有内容结构 |

两套网站均为纯静态文件，不需要安装依赖或执行构建命令。

## 新版篇章

| 页面 | 篇章 |
| --- | --- |
| [index.html](index.html) | 序章：土地与水之间 |
| [fieldwork.html](fieldwork.html) | 第一篇：土地与劳作 |
| [interview.html](interview.html) | 第二篇：人与村庄 |
| [survey.html](survey.html) | 第三篇：产业与生计 |
| [visit.html](visit.html) | 第四篇：记忆与新生 |
| [lake.html](lake.html) | 第五篇：水与候鸟（乌梁素海） |

## 目录结构

```text
鹿耘河套/
├── index.html              # GitHub Pages 默认入口（纪实新版）
├── fieldwork.html          # 新版内容页面
├── interview.html
├── survey.html
├── visit.html
├── lake.html
├── assets/                 # 新版样式、脚本和图片
├── classic/                # 可独立访问的经典版网站
│   ├── index.html
│   └── assets/
├── .nojekyll               # 告知 GitHub Pages 直接发布静态文件
├── .gitignore
├── LICENSE
└── README.md
```

## 本地预览

直接双击根目录的 `index.html` 即可查看新版；双击 `classic/index.html` 可查看经典版。

也可以在仓库根目录启动本地服务器：

```powershell
python -m http.server 4173
```

然后访问：

- 新版：`http://127.0.0.1:4173/`
- 经典版：`http://127.0.0.1:4173/classic/`

## 发布到 GitHub Pages

1. 在 GitHub 创建一个空仓库，不要额外生成 README、许可证或 `.gitignore`。
2. 将本地仓库关联到 GitHub，并推送 `main` 分支。
3. 在仓库的 **Settings → Pages** 中，将来源设置为 **Deploy from a branch**。
4. 选择 `main` 分支与 `/ (root)` 目录并保存。

发布完成后，仓库主页地址展示新版；在地址末尾添加 `/classic/` 即可访问经典版。

## 内容与发布说明

- 网站不依赖外部 CDN，主要页面、图片、样式与脚本均已存入仓库。
- 页面中的公开资料来源及公众号文章属于外部链接，点击时需要联网。
- 现场观察、受访者讲述与公开资料应分开标注。
- 发布人物近景、入户影像和二维码前，请再次确认授权与有效性。
