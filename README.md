# THE COMMON OBJECT. / 物件公社

> **OBJECTS IN TRANSIT.**  
> **Not everything needs to be owned. Objects circulate. Creativity accumulates.**  
> 不是所有东西都需要拥有。物件在流转，创意在积累。

**Live Experience 在线体验：** https://codfish-cloud551.github.io/the-common-object/

---

## Overview / 项目简介

**THE COMMON OBJECT.（物件公社）** 是南京艺术学院艺术管理专业《艺术政策与法律法规》课程实践项目，构想并呈现了一个由艺术院校学生发起并运营的校园艺术创作资源共享组织（**A Student-Run Creative Commons**）。

本项目不是商业二手交易平台，也不是传统电商网页，而是一座**小型的、活的、可以借东西的校园数字档案馆**。通过 **Blender 预渲染空间摄影 + 瑞士现代主义数字界面 + 数字《物件护照》 + 模拟流转盖章机制**，完整呈现物件公社的理念、治理制度与校园落地原型。

---

## Core Experience / 核心体验

- **One Studio, Four Perspectives / 单一连续 60 m² 校园工作室**
  - 由单一 Blender Cycles 母工程统一建模与自然侧窗光照渲染，涵盖 **01 RECEPTION 接待区**、**02 COLLECTION 陈列区**、**03 ARCHIVE 档案区** 三大功能区域，并通过 6 段 1080p 双向预渲染镜头动画实现无跳帧空间漫游。
- **Hero Object `OBJ-0027` / 核心策展物件：红色绒面背景布**
  - 跨越服装作品集、实验戏剧《夜航》、时尚短片《渡》与摄影装置《红》四个专业与四种用途；配套完整物件详情页、横向数字流转时间轴与概念演示履历。
- **Digital Object Passport / 交互式数字《物件护照》**
  - 深酒红细纹纸质封面与双页展开内页，全部由 HTML / CSS / SVG 实时构建，内含物件证件照、虚构档案机读编码（MRZ）与原创工业橙矢量 SVG 签证印章系统。
- **Simulated Circulation & Dynamic Stamping / 模拟借用与动态盖章**
  - 完整实现 `AVAILABLE → BORROWED` 模拟借用闭环，生成 `CIRCULATION NO. 005` 动态落印印章并实时同步至全站与护照第五签注位，支持 LocalStorage 持久化与一键演示重置（`DEMO TRANSACTION · 不采集任何个人信息`）。

---

## Technical Architecture / 技术路线

**VISUAL FIDELITY OVER TECHNICAL COMPLEXITY · MINIMUM SCOPE, MAXIMUM FIDELITY**

- **3D & Rendering:** Blender 5.3.0 · Cycles (OptiX GPU) · AgX Color Management · 8K Hero Textile Assets
- **Frontend:** Vite + TypeScript + HTML / CSS / SVG（无 WebGL 运行时负担，面向普通学生轻薄本与移动端竖屏优化）
- **Media Budget:** 首屏关键载荷 `0.25 MB` · 5 张 1080p 高保真 WebP 静态图（`0.95 MB`）· 6 段 1080p 双向 H.264 转场视频（`5.48 MB`）· 全站发布包总计 `6.54 MB`

---

## Credits / 项目团队

**南京艺术学院 · 校园艺术资源共享与循环利用协会（筹） · ARCHIVE NO. 001**

- 主席（战略与对外统筹）：杨子璇
- 副主席（内容与策展）：吕鑫妍
- 秘书长（运营与档案）：吴佩瑶
- 首席财务官（财务与风控）：叶姝含

---

*Concept Prototype · Demo transaction data is clearly separated from real campus operations.*
