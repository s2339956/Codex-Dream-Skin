import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = fs.readFileSync(path.join(root, "assets/dream-skin.css"), "utf8");
const renderer = fs.readFileSync(path.join(root, "assets/renderer-inject.js"), "utf8");
const injector = fs.readFileSync(path.join(root, "scripts/injector.mjs"), "utf8");
const duskTheme = JSON.parse(fs.readFileSync(
  path.join(root, "presets/preset-mushoku-tensei-dusk/theme.json"),
  "utf8",
));
const duskJapaneseTheme = JSON.parse(fs.readFileSync(
  path.join(root, "presets/preset-mushoku-tensei-dusk-ja/theme.json"),
  "utf8",
));

// 推荐配置必须把三组主题色用于可见组件，并只在首页显示主题文案。
assert.match(renderer, /setStyleProperty\(root, "--dream-skin-quote"/);
assert.match(css, /data-feature="game-source"\]::before[\s\S]*content: var\(--dream-skin-name/);
assert.match(css, /data-feature="game-source"\]::after[\s\S]*var\(--dream-skin-quote/);
assert.match(css, /aside\.app-shell-left-panel :is\(button, a\) svg[\s\S]*var\(--ds-secondary/);
assert.match(css, /\[aria-current="page"\][\s\S]*var\(--ds-highlight-rgb/);
assert.match(css, /main\.main-surface :is\(h1, h2, a\)[\s\S]*var\(--ds-accent/);
assert.match(injector, /choice\(raw\.sidebarMode, "sidebarMode", \["native", "glass"\]\)/);
assert.equal(duskTheme.sidebarMode, "glass");
assert.equal(duskJapaneseTheme.sidebarMode, "glass");

// Codex 原生图示容器带有 justify-start；圆环改成 Grid 后必须同时把
// Grid 轨道置中，否则 21px SVG 会在 38px 圆环内固定向左偏移 7.5px。
assert.match(
  css,
  /button > span:first-child > span:first-child[\s\S]*place-content: center !important;/,
);

console.log("PASS: 推荐配置已覆盖首页文案与任务页三组主题色。");
