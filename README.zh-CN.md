<div align="center">

<img src="./skills/ninja-lucid3d/assets/icon.svg" width="80" height="80" alt="Ninja Lucid3D Icon" />

# Ninja Lucid3D（电影级 3D 原理解析 Skill）

**一句话生成电影级写实、科学严谨、真 60 FPS 流畅交互的 3D 剖面与原理解析作品——默认零依赖纯 Three.js，仅在突破几何天花板时自动升级 Blender 5.3 Draco 可动精模。**

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/Docs-English-2563eb?style=for-the-badge" alt="English" /></a>
  <a href="./README.zh-CN.md"><img src="https://img.shields.io/badge/%E6%96%87%E6%A1%A3-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-dc2626?style=for-the-badge" alt="简体中文" /></a>
</p>

<p>
  <a href="https://github.com/NinJaSir/ninja-lucid3d/releases/latest"><img src="https://img.shields.io/github/v/release/NinJaSir/ninja-lucid3d?style=flat-square&color=7c3aed" alt="Latest Release" /></a>
  <a href="https://github.com/NinJaSir/ninja-lucid3d/stargazers"><img src="https://img.shields.io/github/stars/NinJaSir/ninja-lucid3d?style=flat-square&color=eab308" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/badge/License-MIT-10b981?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/3D_%E5%BC%95%E6%93%8E-Three.js_WebGL2_%2B_Blender_5.3-0ea5e9?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js + Blender" />
  <img src="https://img.shields.io/badge/%E5%AE%9E%E6%B5%8B%E5%B8%A7%E7%8E%87-59.9_FPS_%C2%B7_Median_%E2%89%A4_20ms-f59e0b?style=flat-square" alt="59.9 FPS" />
  <img src="https://img.shields.io/badge/%E9%80%82%E9%85%8D%E5%B9%B3%E5%8F%B0-Claude_Code_%7C_Codex_%7C_Antigravity_%7C_Cursor-ec4899?style=flat-square" alt="Multi-Agent Support" />
  <img src="https://img.shields.io/badge/%E5%AE%9E%E6%B5%8B%E6%A1%88%E4%BE%8B-15_%E5%A4%A7%E5%AD%A6%E7%A7%91%E6%96%B9%E5%90%91-6366f1?style=flat-square" alt="15 Scientific Disciplines" />
</p>

<p>
  <a href="#快速安装">快速安装</a> &nbsp;·&nbsp;
  <a href="#什么时候留在纯-threejs什么时候才必须升-blender">Three.js vs Blender</a> &nbsp;·&nbsp;
  <a href="#完整-8-参数控制表">8 参数控制</a> &nbsp;·&nbsp;
  <a href="#十五大不同学科方向实测案例总览prompt--实测结果--实拍画面">15 学科实测案例</a> &nbsp;·&nbsp;
  <a href="#五阶段制作与防作弊自动化验收流水线">验收门禁</a> &nbsp;·&nbsp;
  <a href="#仓库目录结构">仓库结构</a>
</p>

<br />

<table>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/showcase/demo-wing-hybrid.gif" alt="客机高升力机翼实时 3D 演示" />
      <br />
      <sub><b>航空气动与结构 · Blender 5.3 Draco 精模（473 KB）+ Three.js</b><br />起飞 → 35° 双缝富勒襟翼进近 → 大迎角失速 → 55° 接地扰流板 → 双梁油箱翼盒拆解</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/showcase/demo-ear-hybrid.gif" alt="雕塑级人耳与耳蜗实时 3D 演示" />
      <br />
      <sub><b>人类解剖与听觉神经 · Blender 5.3 双精模（816 KB）+ Web Audio</b><br />雕塑级耳廓 → 22.1× 锤砧镫听小骨增压 → 耳蜗分频行波 → 4 kHz 毛细胞受损对比</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="./docs/showcase/demo-engine-hybrid.gif" alt="四冲程汽车发动机实时 3D 演示" />
      <br />
      <sub><b>汽车动力与热力学 · Blender 5.3 Draco 精模（310 KB）+ Three.js</b><br />进气 → 压缩 → 做功膨胀 → 排气 → 火花塞失火扭矩归零对照</sub>
    </td>
    <td align="center" width="50%">
      <img src="./docs/showcase/demo-fiber-pure.gif" alt="海底光缆纯 Three.js 实时演示" />
      <br />
      <sub><b>光子学与海底通信 · 100% 零依赖纯 Three.js</b><br />逐层剥开铠装 → NA 接收锥临界角 → 弯曲全反射 → 波分复用色散 → EDFA 放大器</sub>
    </td>
  </tr>
</table>

</div>

---

## 为什么选择 Ninja Lucid3D？

传统 3D 原理图 Skill 往往只在白底画布上堆叠塑料几何块，或者为了显得“专业”硬塞一堆没依据的伪常数、杂乱卡片和无意义噱头。

**Ninja Lucid3D v4.5.0** 围绕一条核心工程铁律打造：

> **把一个完整科学机制以真 60 FPS 放进真实 360° 世界——默认优先零依赖纯 Three.js，仅在突破几何天花板时自动启用 Blender Draco 精模，绝不降级工程真实度，也不堆砌杂乱 UI 与伪常数。**

| 对比维度 | 传统 3D 原理图 Skill | **Ninja Lucid3D v4.5.0** |
|---|---|---|
| **工程精度与受众解耦** | 大白话提问就产出粗糙简笔画 | **结构真实度永远默认专家级**（真缝翼、真收容槽、真骨骼关节与解剖分层）；`audience` 仅控制文案通俗度与公式暴露深度 |
| **技术栈边界（`stack=auto`）** | 只能手写粗糙几何块，或盲目滥用重型资产 | **纯 Three.js 优先（~75–80% 默认）**：规则/参数化题材保持零依赖纯 Three.js；**仅命中 3 大几何硬天花板**（自由曲面解剖、铸件布尔剖切腔体、雕塑级多层地貌）且本机装有 Blender 时，才自动升级 **Blender 5.3 `< 1 MiB` Draco 可动 GLB + Three.js 实时物理** |
| **专业补齐与科学诚实** | 容易照搬浅层表达或编造常数 | **证据分级机制锚点编译器**（`术语 → 物理含义 → 3D/因果后果 → 验证方式`），全部数值严格分级为 **`verified / derived / illustrative / unknown`** |
| **共创节奏与留白排版** | 开工前拿术语拷问用户，或首屏塞满杂乱卡片 | **原型先行共创 + 首屏 `≥ 62%` 留白**：开工前 0 次技术拷问，首屏最多 3 个克制功能区，高阶图表/挑战/原理抽屉默认收起按需展开 |
| **物理驱动交互与拟音** | 被动点“下一步”或到处强塞假音效 | **能力矩阵声明（`required / optional / not-applicable`）**：强制 `setPointerCapture`/`pointercancel` 拖拽防卡死、单流追踪、仅在物理可听题材启用默认静音 Web Audio |
| **表面与空间层次** | 单一纯色 | 按介质调整粗糙度与微法线，按交界几何计算 AO，按尺度与散射条件启用距离雾。交互默认关闭景深，持续超预算时自适应降级。缺少表面变化通道会触发静态提醒。 |
| **防敷衍双门禁验收** | 只看代码或放行 30 FPS 擦线作品 | **静态深度审计（`validate_exhibit.py`：去注释/字符串、GLB Draco 压缩头与 PMREM `sigma ≤ 0.04` 检查）** + **Chrome WebGL2 真 60 FPS 双门槛（`median ≤ 20 ms` + `P95 ≤ 33.4 ms`）、曝光与 HUD 遮挡率体检及真实交互断言（`capture_cinema.mjs`）** |

**体验原有启动示例**　暂停旋转后，在同一角度切换「纯色塑料」与「Lucid3D PBR」，再固定光照调整粗糙度。

```sh
cd skills/ninja-lucid3d/templates/standalone-vite-app
npm install && npm run dev -- --strictPort  # http://127.0.0.1:5173/
```

---

## 什么时候留在纯 Three.js？什么时候才必须升 Blender？

| 留在 **纯 Three.js**（~75–80% 题材默认） | 升级 **Blender 可动 Draco GLB + Three.js**（3 大几何硬天花板） |
|---|---|
| 规则、分层、对称、参数化或公式驱动几何（微结构、光学/波场、流体/大气、天体轨道、平面连杆、简洁挤出/车削机构） | **天花板 1 — 自由曲面生物与解剖雕塑**：非对称器官、分叉血管/神经、骨骼关节、复杂细胞组织横切，纯基本体极易像气球拼装 |
| 依赖连续实时形变、动态剖切面或实时参数扫描的物理机制 | **天花板 2 — 铸件/模压厚壁壳体布尔剖切与多曲管腔**：铸造外壳、多曲道气口、复曲面扭转叶片与嵌套配合壳体，需真实壁厚布尔与光滑倒角 |
| 快速迭代、零外部依赖、超小离线包（`≤ 1 MiB`）或未装 Blender 的环境 | **天花板 3 — 雕塑级多层地质剖面或精细浮雕**：含地下空腔与悬挑的侵蚀地貌、阶梯地质断面或雕刻建筑榫卯 |

---

## 快速安装

### 方式一：通用 Agent Skills CLI（推荐）
一键适配 **Claude Code**、**OpenAI Codex**、**Google Antigravity**、**Cursor**：

```bash
npx skills add NinJaSir/ninja-lucid3d
```

或指定目标编程助手：

```bash
npx skills add NinJaSir/ninja-lucid3d -a claude-code -a codex -a antigravity
```

### 方式二：Claude Code 插件市场

```text
/plugin marketplace add NinJaSir/ninja-lucid3d
/plugin install ninja-lucid3d@ninja-lucid3d
```

### 方式三：手动复制安装

```bash
# 项目级安装（Antigravity / Codex / Cursor）
cp -R skills/ninja-lucid3d /你的项目路径/.agents/skills/ninja-lucid3d

# 全局安装（Antigravity / Codex / DeepSeek Harness）
cp -R skills/ninja-lucid3d ~/.gemini/config/skills/ninja-lucid3d
cp -R skills/ninja-lucid3d ~/.codex/skills/ninja-lucid3d
cp -R skills/ninja-lucid3d ~/.dsh/skills/ninja-lucid3d
```

*（可选）* 在空目录从零开始时，可直接复制内置的 Vite + React + Three.js 启动模板（内置零 404 SVG 图标）：

```bash
cp -R skills/ninja-lucid3d/templates/standalone-vite-app my-exhibit
cd my-exhibit && npm install && npm run dev
```

*（可选）* 若希望命中 3 大天花板时自动启用 **Blender 混合 Draco 精模**，本机安装 Blender 5.2+ / 5.3+ 即可（macOS：`brew install --cask blender`）。未安装 Blender 时自动无缝运行 100% 纯 Three.js，零报错。

完整环境配置见 [docs/PLATFORM-INSTALL.md](./docs/PLATFORM-INSTALL.md)。

---

## 用户使用指引：一句话生成电影级 3D 交互世界

普通用户**只需发一句大白话**；以下 8 个控制参数全部带有静默默认值，支持 `key=value` 或自然语言覆盖（**不会为了默认参数强行增加确认轮次**）。

### 完整 8 参数控制表

| # | 参数名 | 可选值 | 默认值 | 会多一次交互吗？ | 控制什么 |
|---|---|---|---|---|---|
| 1 | **`topic`**（必填） | 任意物理/生物/机械/自然现象原话 | — | 仅方向严重模糊时 Gate ① 问 0–1 句大白话 | 驱动 3–5+ 个证据分级机制锚点编译 |
| 2 | **`evidence`**（专业原理与依据） | `yes` \| `no` | **`yes`** | **否（静默默认）** | `yes`：右上角显示「原理与依据」按钮（抽屉首屏默认折叠不遮挡画面）；`no`：前端彻底隐藏按钮与抽屉，但**绝不降低内部科学建模与文献核验标准** |
| 3 | **`audience`**（受众深度） | `auto` \| `kids` \| `k12` \| `general` \| `expert` | `auto` | 仅存在实质歧义时 Gate ① 问 1 句 | **仅控制**文案通俗度、类比风格与首屏公式暴露层级——**绝不降级 3D 工程拆解精度** |
| 4 | **`stack`**（3D 技术栈） | `auto` \| `threejs` \| `hybrid` | `auto` | **否（绝不拷问技术栈）** | **纯 Three.js 优先**；仅在装有 Blender 且命中 3 大几何硬天花板时自动升级 `hybrid`（Blender Draco 精模 `≤ 1 MiB` + Three.js 实时物理） |
| 5 | **`mode`**（共创节奏） | `interactive` \| `auto` | `interactive` | 控制 Gate ①/② 停顿 | `interactive`：先交付可玩核心，再给 2–3 条大白话深化支线；`auto`：全程 0 打断一次交付 |
| 6 | **`lang`**（界面与讲解语言） | `auto` \| `zh-CN` \| `en` | `auto` | 否 | 自动跟随提问语言输出全部 3D 标签、HUD 与讲解 |
| 7 | **`audio`**（交互拟音） | `auto` \| `off` | `auto` | 否 | `auto`：按物理声学判定——仅在真实介质产生 20 Hz–20 kHz 可听振动且有助理解时启用默认静音 Web Audio，其余标 `not-applicable`；`off`：禁用音频 |
| 8 | **`preset`**（页面形态） | `standalone` \| `embed` | `standalone` | 否 | `standalone`：独立全屏展页；`embed`：紧凑卡片嵌入布局（适合搭配 `evidence=no`） |

### 直接抄作业的 Prompt 写法

```text
# 1. 最简一句话（默认 evidence=yes, stack=auto, mode=interactive）
用 ninja-lucid3d 讲清楚芯片里的晶体管怎么用电压控制开关，以及做到 2 纳米为什么会漏电

# 2. 极简无原理面板展示版（常用于展厅大屏或课程内嵌卡片）
用 ninja-lucid3d 讲清楚人类耳朵怎么把空气振动变成大脑听懂的声音，evidence=no，preset=embed

# 3. 指定纯 Three.js + 首屏完整硬核工程公式
用 ninja-lucid3d 讲清楚大型客机机翼如何产生升力与失速，stack=threejs，audience=expert

# 4. 全自动一条龙交付（零停顿）
用 ninja-lucid3d 讲清楚四冲程汽车发动机怎么把汽油烧成车轮的动力，mode=auto
```

### 原型先行多轮共创体验（`mode=interactive`）

1. **第 1 轮（你只发一句话）**：`用 ninja-lucid3d 讲一下飞机机翼为什么能把几百吨的客机托上天`
   - Agent 静默解析全部 8 参数、**0 次技术拷问**先交付 60 FPS 可交互核心原型，再在 Gate ② 给出 **2–3 条大白话专业深化支线**（如大迎角失速、起降增升襟翼、翼尖涡流）。
2. **第 2 轮（你用大白话选支线）**：`把失速和起降襟翼加上，让我亲眼对比收/放襟翼的升力变化`
   - Agent 在原模型上增量补齐弯曲富勒襟翼、失速分离回流与守恒单测，重跑 WebGL2 真实输入验收并保持 59.9 FPS。

---

## 十五大不同学科方向实测案例总览（Prompt → 实测结果 → 实拍画面）

以下 **15 个完全不同学科领域**的交互展品，全部由 `ninja-lucid3d` 根据一句话自然语言提示词独立生成，并在无头 Chrome WebGL2 中实测通过（**0 控制台报错、0 页面报错、活跃拖动稳定 59.9 FPS**）。

---

### 01 · 航空气动与机械结构 — 大型客机高升力机翼系统（`Blender 混合精模`）

> **Prompt**：`用 ninja-lucid3d 讲清楚大型客机机翼如何产生升力、如何通过完整高升力系统与飞行阶段实现起飞/爬升/巡航/进近下降/失速与接地减速，stack=auto，evidence=yes`

- **实测结果**：自动升级 **Blender 5.3 Draco 压缩精模（`473 KB`、`63,202` 面、17 个可动节点）+ Three.js 实时气动（`1,938` 行）**。还原凹弧富勒襟翼收容槽（0° 嵌平、35° 开双缝）、前缘缝翼、整流罩内丝杠滑车、55° 液压扰流板、含油箱隔板的双梁可拆翼盒，以及 6 飞行阶段 `α = θ − γ` 四力平衡。
- **验收数据**：Blender `qa_check` & `check_export` PASS · **11/11** 单测 · **23/23** Playwright 真实输入 · **59.9 FPS / P95 16.8 ms**（0 掉帧）。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/01-wing-approach.jpg" alt="进近下降双缝道富勒襟翼" /><br /><sub>进近下降（俯仰 +4°、航迹 −3°、迎角 7°）：前缘缝翼与 35° 富勒襟翼双缝气流贴附</sub></td>
    <td width="50%"><img src="./docs/showcase/01-wing-wingbox.jpg" alt="双梁油箱翼盒拆解" /><br /><sub>抬升上蒙皮露出的前/后梁、纵桁、翻边翼肋与整体油箱隔板</sub></td>
  </tr>
</table>

---

### 02 · 人类解剖与听觉神经 — 雕塑级人耳、听小骨与柯蒂氏器（`Blender 混合精模`）

> **Prompt**：`用 ninja-lucid3d 讲清楚人类耳朵如何把空气声波一步步放大并变成大脑听懂的神经信号，以及强噪声为什么最先损伤高频听力，stack=auto，evidence=yes`

- **实测结果**：**Blender 5.3 双精模（共 `816 KB`：`76,136` 面 + `38,878` 面）+ Three.js（`1,797` 行）+ 默认静音 Web Audio 纯音试听**。雕塑级耳廓与颞骨剖面、真骨骼形态锤砧镫杠杆（`22.1×` 压强比）、Greenwood 耳蜗分频（`125 Hz ↔ 8 kHz`）、3.8 万面柯蒂氏器毛细胞受损对比与 **`24.001 dB`** 4 kHz 实测试听衰减。
- **验收数据**：Blender `qa_check` & `check_export` PASS · **8/8** 单测 · **23/23** Playwright · **59.9 FPS / P95 16.7 ms**（0 掉帧）。

<table>
  <tr>
    <td colspan="2"><img src="./docs/showcase/02-ear-overview.jpg" alt="雕塑级人耳全通路解剖" /><br /><sub>听觉全链路：雕塑级耳廓、外耳道声波、听小骨、螺旋耳蜗行波与大脑听觉皮层</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="./docs/showcase/02-ear-ossicles.jpg" alt="锤骨砧骨镫骨中耳增压解剖" /><br /><sub>医学图谱级锤骨、砧骨、镫骨关节杠杆（22.1× 面积比 × 杠杆比增压）</sub></td>
    <td width="50%"><img src="./docs/showcase/02-ear-corti.jpg" alt="柯蒂氏器高频毛细胞噪声损伤" /><br /><sub>3.8 万面柯蒂氏器：4000 Hz 蜗底外毛细胞受损毛束炸裂与 24.0 dB 试听衰减</sub></td>
  </tr>
</table>

---

### 03 · 汽车动力与热力学 — 四冲程汽车发动机与传动链（`Blender 混合精模`）

> **Prompt**：`用 ninja-lucid3d 讲清楚四冲程汽车发动机怎么把汽油烧成车轮的动力，mode=auto`

- **实测结果**：**Blender 5.3 Draco 精模（`310 KB`、`45,008` 面）+ Three.js + 默认静音 Web Audio 机械/燃烧拟音**。完整呈现 DOHC 气门与弹簧、三道活塞环、工字连杆、三级减速齿轮（`曲轴 2 圈 → 车轮 1 圈`）、CV 半轴与驱动轮；支持**直接手拖 3D 齿轮摇动曲轴**，并可一键断开火花塞点火对比「有燃烧推力 vs 纯惯性空转」；同时验证了汽修工位可合上外缸壳版本（`471 KB` Draco、`76,380` 面、0 掉帧）。
- **验收数据**：Blender `qa_check` & `check_export` PASS · **6/6** 单测 · **19/19** Playwright · **59.9 FPS / P95 16.7 ms** · 首屏 HUD 仅占 `12.5%`。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/11-engine-power.jpg" alt="四冲程发动机做功冲程" /><br /><sub>做功冲程（435° 曲轴角）：燃气膨胀推下活塞，经连杆与 2:1 齿轮驱动车轮</sub></td>
    <td width="50%"><img src="./docs/showcase/11-engine-misfire.jpg" alt="断火失火对照实验" /><br /><sub>断开火花塞点火：活塞虽在外力下继续下行，但燃烧扭矩瞬间归零</sub></td>
  </tr>
  <tr>
    <td colspan="2"><img src="./docs/showcase/11-engine-workshop.jpg" alt="汽修工位可合上外壳剖面版" /><br /><sub>汽修工位可合上外壳版（471 KB Draco、7.6 万面、0 掉帧），支持直接手摇飞轮</sub></td>
  </tr>
</table>

---

### 04 · 极紫外纳米光刻 — 13.5 nm EUV 光刻机（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚极紫外光刻机怎样用 13.5 纳米光线和反射镜把纳米电路印到硅晶圆上`

- **实测结果**：纯 Three.js 真空光路腔体，演示 CO₂ 双脉冲激光轰击锡滴产生 13.5 nm 等离子体、为什么必须用 Mo/Si 多层布拉格反射镜替代玻璃透镜、4:1 缩小投影到虹彩硅晶圆、纳米级 6° 斜入射 3D 掩模阴影偏差（`h tan θ / 4`）、防尘膜保护与曝光剂量显影剖面。
- **验收数据**：**9/9** 单测 · 0 错 0 警 · **59.9 FPS / P95 16.8 ms**。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/12-euv-optics.jpg" alt="EUV 极紫外光刻机整机光路" /><br /><sub>真空腔全光路：CO₂ 双脉冲锡滴激发 → 6° 反射掩模 → Mo/Si 多层镜 → 4:1 晶圆成像</sub></td>
    <td width="50%"><img src="./docs/showcase/12-euv-mask-shadowing.jpg" alt="EUV 掩模 3D 阴影效应" /><br /><sub>纳米放大掩模阴影：6° 斜入射造成竖线侧壁遮光、横竖线宽出现系统性偏差</sub></td>
  </tr>
</table>

---

### 05 · 光子学与海底光通信 — 海底光缆、NA 接收锥与 EDFA 中继（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚比头发丝还细的海底光缆怎样把多路光信号送过一万公里`

- **实测结果**：纯 Three.js 连续剥层滑块（铠装钢丝 → 聚乙烯绝缘 → 10 kV 直流铜管 → 125 μm 包层与 9 μm 纤芯）直连掺铒光纤放大器（EDFA）；内置**数值孔径 `NA = 0.342` 接收锥实时入射角滑块**、弯曲全反射漏光阈值、波分复用色散展宽，以及功率放大与色散补偿独立对照实验。
- **验收数据**：**6/6** 单测 · 15 组实拍 · **59.9 FPS / P95 16.8 ms**。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/14-fiber-cable.jpg" alt="海底光缆剥层与 EDFA 放大器" /><br /><sub>逐层剥开抗拉钢丝与 10 kV 供电铜管，直视 9 μm 纤芯与 EDFA 盘绕中继放大器</sub></td>
    <td width="50%"><img src="./docs/showcase/14-fiber-na-cone.jpg" alt="光纤数值孔径 NA 接收锥" /><br /><sub>拖动空气入射角跨越 19.98° 接收半角，直观观察全反射与包层漏光临界点</sub></td>
  </tr>
</table>

---

### 06 · 半导体与量子物理 — 2 nm 环栅晶体管与量子隧穿漏电（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚芯片里的晶体管怎么用电压控制开关，以及做到 2 纳米为什么会漏电`

- **实测结果**：仅 **868 行**纯 Three.js（物理判定 `audio=not-applicable`）。拆穿“2 纳米即栅长”误区，呈现三层水平硅纳米片与环绕金色金属栅；支持**直接上下拖动 3D 金色栅接点调压**，缩短栅长（`16 nm → 6 nm`）实时展示短沟道势垒压低与指数衰减波尾量子隧穿。
- **验收数据**：**9/9** 单测 · **17/17** Playwright + **6/6** 指针恢复 · **59.9 FPS / P95 16.8 ms**。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/03-transistor-2nm.jpg" alt="2 nm 环栅晶体管导通状态" /><br /><sub>栅压越过阈值后，三层硅纳米片沟道形成连续电子导通流</sub></td>
    <td width="50%"><img src="./docs/showcase/03-transistor-tunneling.jpg" alt="6 nm 短沟道量子隧穿漏电" /><br /><sub>0.00 V 关断时将栅长缩至 6 nm：势垒变窄变矮，电子波函数穿透形成关态漏电</sub></td>
  </tr>
</table>

---

### 07 · 植物生理与细胞生物学 — 光合作用、光补偿点与呼吸作用（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲一下植物光合作用与呼吸作用`

- **实测结果**：纯 Three.js 阔叶解剖剖面（脉络上表皮、栅栏组织、海绵组织气隙与双保卫细胞围成的**单一共用气孔**）。精准呈现**光补偿点（`2.00 − 2.00 = 0.00`）时叶外净流归零、叶内 4 条叶绿体↔线粒体 O₂/CO₂ 通路持续运转**，且呼吸速率昼夜恒定不随光照飘移。
- **验收数据**：**9/9** 单测 · **25/25** Playwright + **8/8** 指针恢复 · **59.9 FPS / P95 16.8 ms**。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/04-leaf-daylight.jpg" alt="强光白天净放氧" /><br /><sub>明亮日光（80/100）：光合产氧 (+4.00) 超过呼吸耗氧 (−2.00)，气孔净排出氧气</sub></td>
    <td width="50%"><img src="./docs/showcase/04-leaf-photosynthesis.jpg" alt="光补偿点零净交换" /><br /><sub>光补偿点平衡态：叶外净流彻底消失，叶内叶绿体与线粒体气体循环仍清晰可见</sub></td>
  </tr>
</table>

---

### 08 · 乐器声学与精密连杆 — 三角钢琴复奏击弦机（`纯 Three.js + Web Audio`）

> **Prompt**：`用 ninja-lucid3d 讲清楚三角钢琴琴槌为什么敲完琴弦不粘弦，以及半松键怎么实现每秒连弹十几次`

- **实测结果**：纯 Three.js A4 单键全解剖 + 实时合成 Web Audio 钢琴音色（`pp / mf / ff` 力度与延音踏板）。精准还原平衡销、联动杆、顶杆、复奏杠杆、断联调节（`2 mm 正常 vs 0 mm 闷音故障`）、挡托接槌、毛毡压缩，以及踩下延音踏板后的五度/八度交感共鸣驻波。
- **验收数据**：**5/5** 单测 · 实测 **12.06 次/秒** 极速连弹 · **59.9 FPS / P95 16.7 ms**（0 掉帧）。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/13-piano-escapement.jpg" alt="三角钢琴双重擒纵击弦机" /><br /><sub>A4 双重擒纵机构：顶杆提前断联、琴槌惯性击弦、复奏杠杆半松键复位</sub></td>
    <td width="50%"><img src="./docs/showcase/13-piano-resonance.jpg" alt="延音踏板交感共鸣" /><br /><sub>踩下延音踏板抬起全部制音器，激发 E5 五度与 A5 八度弦交感共鸣</sub></td>
  </tr>
</table>

---

### 09 · 电化学与新能源安全 — NMC 811 锂离子电池与热失控（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚锂离子电池充放电原理、为什么冬天快充伤电池，以及针刺为什么会引发热失控`

- **实测结果**：双尺度方形铝壳电芯剖面——层状石墨负极、微孔隔膜、NMC 811 正极颗粒，单流追踪 `Li⁺` 与外电路 `e⁻`；展示 `−10 °C` 低温快充锂枝晶析出，以及 `100% vs 20% SOC` 钢针穿刺对比与三级热失控（`90 °C SEI → 130 °C 闭孔 → 180 °C 正极释氧`）。
- **验收数据**：**5/5** 单测 · 0 错 0 警 · **59.9 FPS / P95 16.7 ms**。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/08-battery-nmc811.jpg" alt="NMC 811 锂离子电池剖面" /><br /><sub>双尺度电芯剖面，支持单独追踪内部 Li⁺ 脱嵌与外电路电子流向</sub></td>
    <td width="50%"><img src="./docs/showcase/08-battery-runaway.jpg" alt="钢针穿刺与正极释氧热失控" /><br /><sub>100% SOC 针刺隔膜破裂短路，触发 180 °C 正极释氧自持放热</sub></td>
  </tr>
</table>

---

### 10 · 中尺度强对流气象 — 超级单体雷暴与龙卷风（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚暖湿空气和风切变怎样长成超级单体雷暴和龙卷风，以及旋转半径变小为什么风速暴涨`

- **实测结果**：360° 大平原强对流实景，6 阶段完整演化（晴天升温 → 积云 → 风切变 → 涡管倾转 → 触地 → 绳状消亡）；拖动旋转半径验证比角动量近似守恒（`r · v_θ ≈ const`），纵剖悬空漏斗揭示“看不见的近地卷尘强风与中心下沉眼”，并对比多涡旋摆线路径。
- **验收数据**：**4/4** 单测 · 13 视角全验 · **59.9 FPS / P95 16.7 ms**（0 掉帧）。

<table>
  <tr>
    <td width="50%"><img src="./docs/showcase/09-tornado-supercell.jpg" alt="超级单体雷暴与龙卷风全景" /><br /><sub>360° 大平原超级单体雷暴入流与多涡旋龙卷风触地</sub></td>
    <td width="50%"><img src="./docs/showcase/09-tornado-section.jpg" alt="龙卷漏斗纵剖与近地隐形强风" /><br /><sub>纵剖悬空白色云漏斗，揭示贴地隐形卷尘强风与中心弱下沉气流</sub></td>
  </tr>
</table>

---

### 11 · 心血管医学与血流动力学 — 人类心脏双循环与二尖瓣反流（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚人类心脏如何为全身和心肌自己供血，包括四瓣膜联动与二尖瓣反流`

- **实测结果**：实体四腔心肌剖面、同步开合四瓣膜、腱索与乳头肌解剖、四路单流追踪（动脉/静脉/SA→AV 电传导/舒张期冠脉灌注），以及一键切换**二尖瓣反流**（前向射血分数 `60% → 30%`，总射血分数维持 `60%`）。
- **验收数据**：0 错 0 警 · 11 组实拍 · **59.9 FPS / P95 16.7 ms**。

![人类心脏二尖瓣反流与冠脉舒张期灌注](./docs/showcase/05-heart-hemodynamics.jpg)

---

### 12 · 核物理与堆芯热工 — 三代压水堆核电站（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚压水堆核电站如何控制链式反应、如何发电，以及为什么不会像原子弹一样爆炸`

- **实测结果**：完整一/二回路多容器剖面——含可调控制棒的压力容器、`15.5 MPa` 稳压器、U 形管蒸汽发生器与多级汽轮发电机；直观演示 `k_eff = 1` 临界调节、负空泡系数固有自锁、停堆余热与氙-135 碘坑。
- **验收数据**：**5/5** 单测 · 0 错 0 警 · **59.9 FPS / P95 16.7 ms**（0 掉帧）。

![三代压水堆核电站剖面](./docs/showcase/06-nuclear-pwr.jpg)

---

### 13 · 精密制表与经典力学 — 镂空机械腕表擒纵与陀飞轮（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚机械表不用电池如何每秒精准走八拍，以及陀飞轮到底抵消了什么误差`

- **实测结果**：制表工坊夹具中的黄铜与烤蓝钢镂空机芯，呈现发条盒、轮系、瑞士杠杆擒纵 `4 Hz / 8 拍` 锁放、`1/5×` 与 `1/20×` 慢放、60 秒陀飞轮位差平均与低动力摆幅日差漂移。
- **验收数据**：**5/5** 单测 · 0 错 0 警 · **59.9 FPS / P95 16.8 ms**。

![镂空机械腕表擒纵与陀飞轮](./docs/showcase/07-watch-tourbillon.jpg)

---

### 14 · 水利工程与航运力学 — 巴拿马运河三级重力船闸（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚巴拿马运河不用水泵怎样把十万吨巨轮抬升 26 米`

- **实测结果**：加通三级船闸热带峡谷剖面（`4.4 m → 12.9 m → 26.0 m`），透明水体剖开展示闸底重力输水暗渠与阀门、人字闸门联动、单流追踪水流方向，以及巨轮上行/下行全流程过闸。
- **验收数据**：**5/5** 单测 · 0 错 0 警 · **59.9 FPS / P95 16.8 ms**。

![巴拿马运河三级重力船闸](./docs/showcase/15-panama-locks.jpg)

---

### 15 · 深海地质与化能合成生态 — 四千米热液黑烟囱（`纯 Three.js`）

> **Prompt**：`用 ninja-lucid3d 讲清楚没有阳光的四千米海底黑烟囱如何长成金属烟囱，并养活无口无胃的巨型管虫`

- **实测结果**：东太平洋海隆 4,000 m 无光深海实景，对比 `40.3 MPa` 深海不沸腾 vs 浅海沸腾、硬石膏→硫化物三阶段烟囱生长、实时化能合成计量实验（`H₂S + 2O₂ → SO₄²⁻ + 2H⁺`），以及巨型管虫共生硫氧化菌微距剖面。
- **验收数据**：**4/4** 单测 · 0 错 0 警 · **59.9 FPS / P95 16.7 ms**。

![四千米深海热液黑烟囱与巨型管虫](./docs/showcase/10-hydrothermal-vent.jpg)

---

## 五阶段制作与防作弊自动化验收流水线

1. **阶段 1 — 参数静默解析、机制锚点编译与卡口 ①**：解析 8 项入参，收敛 3–5+ 个证据分级机制锚点，按「纯 Three.js 优先 / 3 大天花板升 Blender」自主选栈，仅方向有实质歧义时提出 0–1 句大白话问题。
2. **阶段 2 — 冻结科学契约（`<slug>Types.ts` & `<slug>Specs.ts`）**：固化类型、物理方程、守恒不变量、机位、权威原文摘录与简化披露。
3. **阶段 3 — 模块化构建**：编写 PBR/原生 360° 世界（或 Blender 5.3 `< 1 MiB` 可动 Draco GLB）、实时物理流场与运动学、默认静音音频、安全指针捕获恢复与首屏 `≥ 62%` 留白极简 HUD。
4. **阶段 4 — 防作弊静态 + 真实输入 WebGL2 门禁**：
   ```bash
   # 1. 去注释/字符串静态审计 + GLB Draco 压缩头与 PMREM sigma 检查
   python3 skills/ninja-lucid3d/scripts/validate_exhibit.py <展品源码目录>

   # 2. 严格 TypeScript 与纯物理单元测试
   npx tsc --noEmit && npx vitest run

   # 3. Chrome WebGL2 多机位实拍、真 60 FPS 双门槛、HUD 体检与真实交互断言
   node skills/ninja-lucid3d/scripts/capture_cinema.mjs \
     --url http://127.0.0.1:5173/<entry>.html \
     --shots /tmp/shots.json \
     --interactions /tmp/interactions.json \
     --out /tmp/capture \
     --max-median 20.0 --max-p95 33.4 --fail-on-jank
   ```
5. **阶段 5 — 证据交付与卡口 ② 深化**：附实拍图、真实输入通过率、实测中位/P95 FPS、简化披露与 2–3 条大白话专业深化支线。

---

## 仓库目录结构

```text
ninja-lucid3d/
├── .claude-plugin/marketplace.json             # Claude Code 插件市场清单（v4.5.0）
├── skills/ninja-lucid3d/                       # 跨平台 Agent Skill 包
│   ├── SKILL.md                                # 核心规范与 8 参数契约（v4.5.0）
│   ├── agents/openai.yaml                      # OpenAI Codex 展示元数据
│   ├── assets/icon.svg                         # 矢量图标
│   ├── references/                             # 按需加载的 8 份深度工程手册
│   ├── scripts/
│   │   ├── validate_exhibit.py                 # 静态审计 + GLB Draco 压缩头与 PMREM sigma 检查
│   │   └── capture_cinema.mjs                  # WebGL2 实拍、真 60 FPS 双门槛与 HUD/交互门禁
│   └── templates/
│       ├── exhibit-contract.ts                 # 通用 TypeScript 契约模板
│       └── standalone-vite-app/                # 零配置 Vite + React + Three.js 启动脚手架
├── docs/
│   ├── showcase/                               # 15 学科实拍图 + 4 支 WebGL2 动图
│   ├── ARCHITECTURE.md                         # 系统架构说明
│   └── PLATFORM-INSTALL.md                     # 多平台安装与验收环境配置
└── examples/                                   # 跨学科蓝图范例
```

---

## 蓝图示例与参与贡献

- 更多跨学科原理蓝图见 [examples/README.md](./examples/README.md)，整体架构见 [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)。
- 欢迎提交新学科案例蓝图、改进校验规则或补充平台适配——详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

---

## 开源协议

MIT 协议 — 详见 [LICENSE](./LICENSE)。
