# 玫瑰星云 · Rosette Nebula for the Web

一张星云照片、820 颗发光的尘粒和一片缓慢漂移的星空。WebGL 2 驱动云层和尘粒，Canvas 2D 绘制远处的星点。

An animated Rosette Nebula built with React, TypeScript and WebGL 2. The standalone HTML runs offline in a browser.

![WebGL 渲染的玫瑰星云，金色尘粒沿着红色云层移动](docs/preview.webp)

*浏览器实录，预览约为默认速度的 3.4 倍。图片来源见[署名](#图片与许可)。*

[下载单文件 HTML](https://github.com/qinghuazs/rosette-nebula-web/releases/latest/download/rosette-nebula.html) · [下载源码](https://github.com/qinghuazs/rosette-nebula-web/releases/latest) · [查看 macOS Metal 版](https://github.com/qinghuazs/rosette-nebula-macos)

## 直接看动画

下载上面的 `rosette-nebula.html` 后用浏览器打开。图片、尘粒数据和运行脚本都包含在文件里，可以断网使用。发布包解压后也可以双击根目录的同名文件。源码目录中的 `index.html` 是开发入口，需要通过 Vite 打开。

## 本地开发

使用 Node.js 22.12 或更高版本和 npm。

```sh
git clone https://github.com/qinghuazs/rosette-nebula-web.git
cd rosette-nebula-web
npm ci
npm run dev
```

运行 `npm run build` 会先检查 TypeScript，再生成两种产物。

- `dist/index.html` 和 `dist/assets/` 可以一起部署到静态网站。
- `dist/rosette-nebula.html` 可以单独复制和打开。

## 放进自己的 React 页面

将 `src/components/nebula/` 和 `src/assets/` 一起复制到支持导入 CSS、JPG 和 JSON 的 React 项目里，保留相对路径。星空和星云可以独立使用。

```tsx
import { HeroNebula } from './components/nebula/HeroNebula'
import { StarSky } from './components/nebula/StarSky'

export function NightSky() {
  return (
    <section className="night" aria-label="玫瑰星云">
      <StarSky className="stars" />
      <HeroNebula />
    </section>
  )
}
```

```css
.night {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: #090b13;
  display: grid;
  place-items: center;
  min-height: 560px;
}

.stars {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
```

星云通过滤色模式叠在星空上。外层的深色底和 `isolation: isolate` 能让星点透过图片暗部，同时避免与页面其他元素混色。可以通过 `className` 为星云设置不同的最大宽度。

## 从哪里开始读

- [shaders.ts](src/components/nebula/shaders.ts) 定义流场，云层按位置产生不同的位移，尘粒还会沿各自的切线方向漂移。
- [renderer.ts](src/components/nebula/renderer.ts) 上传纹理，解码粒子坐标，依次绘制云层和发光尘粒。
- [NebulaCanvas.tsx](src/components/nebula/NebulaCanvas.tsx) 控制播放、尺寸和 WebGL 上下文恢复。原始周期为 18 秒，默认以 0.7× 播放。
- [StarSky.tsx](src/components/nebula/StarSky.tsx) 按画布面积生成星点，最多绘制 12,000 颗。
- [nebula.css](src/components/nebula/nebula.css) 控制光晕、边缘渐隐和 WebGL 不可用时的漂移动画。

页面隐藏或动画离开视口时暂停绘制。开启「减弱动态效果」后，星云和星空静止。没有 WebGL 2 时，浏览器用 CSS 让图片缓慢漂移。

## 图片与许可

项目代码采用 [MIT](LICENSE)。星云原图为 [Rosette Nebula Captured with DECam](https://noirlab.edu/public/images/noirlab2424a/)，使用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授权，见 [AstroPix 记录](https://www.astropix.org/image/noirlab/noirlab2424a)。

**CTIO/NOIRLab/DOE/NSF/AURA**。图像处理由 T. A. Rector (University of Alaska Anchorage/NSF NOIRLab)、D. de Martin 和 M. Zamani (NSF NOIRLab) 完成。

`rosette.jpg` 是缩放、裁切后的纹理，`nebula-seeds.json` 保存尘粒位置，`docs/preview.webp` 和单文件 HTML 展示了叠加云流、尘粒与星点后的画面。图像及其衍生素材沿用 CC BY 4.0。再分发时请保留图片署名、来源和许可链接，并标明修改。
