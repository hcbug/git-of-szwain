# 沭中我爱你 (Shuzhong I Love You)

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

> **传承沭中精神，弘扬沭中文化，展现沭中风采**

“沭中我爱你”是一个非官方、非盈利的个人项目，旨在通过互联网技术展示江苏省沭阳高级中学（简称“沭中”）的校园文化、历史沿革及杰出校友风采，并为校友提供一个情感寄托与交流的平台。

## 🌟 项目简介

本项目基于纯静态 Web 技术构建，无需后端数据库支持，轻量且易于部署。网站包含了学校介绍、校园风光画廊、校歌在线播放、交互式地图、AI 智能对话助手以及更新日志等功能模块。

**注意**：本网站与沭阳高级中学无任何隶属、授权或合作关系，非校方官方网站。所有内容仅用于校园文化分享与个人技术实践。

## ✨ 主要功能

- **🏫 校园展示**：详细介绍沭中的历史沿革、荣誉称号及知名校友。
- **🖼️ 沉浸式画廊**：支持点击放大、缩放、拖拽查看校园高清图片。
- **🎵 校歌播放**：内置带有同步滚动歌词的校歌播放器。
- **🗺️ 在线地图**：集成百度地图 API，展示沭中各校区地理位置。
- **🤖 AI 助手**：接入讯飞星火 Spark Lite API，提供智能对话服务（支持 Emoji 和颜文字）。
- **📱 响应式设计**：完美适配桌面端、平板及移动端设备。
- **📜 更新日志**：时间线形式展示网站的迭代历程。

## 🛠️ 技术栈

- **核心语言**: HTML5, CSS3, JavaScript (ES6+)
- **样式框架**: 自定义 CSS (使用 CSS Variables 管理主题色), Flexbox/Grid 布局
- **图标库**: [FontAwesome 6.4.0](https://fontawesome.com/)
- **字体**: Noto Serif SC, Roboto
- **API 服务**:
  - 地图: [百度地图 WebGL API](https://lbsyun.baidu.com/)
  - AI: [讯飞星火 Spark Lite](https://xinghuo.xfyun.cn/)
- **加密库**: [CryptoJS](https://github.com/brix/crypto-js) (用于生成 WebSocket 签名)
- **托管平台**: [Vercel](https://vercel.com/) / [Cloudflare Pages](https://pages.cloudflare.com/)

## 📂 目录结构

```text
.
├── about/              # 关于我们页面
├── changelog/          # 更新日志页面
├── chat/               # AI 对话页面
├── index/              # 主页入口
├── map/                # 校园地图页面
├── privacy/            # 隐私政策页面
├── song/               # 校歌播放页面
├── support/            # 支持与鸣谢页面
├── user/               # 用户协议页面
├── pic/                # 图片资源目录
├── 404.html            # 404 错误页面
├── common.css          # 全局通用样式表
├── common.js           # 全局通用脚本
├── index.html          # 根目录入口
└── README.md           # 项目说明文档
```
## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源协议。

## 🙏 致谢

感谢以下工具和服务的支持：

- **AI 生成**: DeepSeek R1, 通义灵码
- **内容来源**: 百度百科, 百度贴吧, 优酷
- **基础设施**: Vercel, Cloudflare, GitHub
- **其他**: WordPress, FontAwesome, CryptoJS

## 📞 联系方式

- **Email**: szwain@126.com
- **GitHub**: [Hong Chang](https://github.com/hcbug)
- **Bilibili**: [洪畅本人](https://space.bilibili.com/3546923357178301)

---

Copyright © 2025-2026 洪畅. All Rights Reserved.
