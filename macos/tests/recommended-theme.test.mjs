import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = fs.readFileSync(path.join(root, "assets/dream-skin.css"), "utf8");
const renderer = fs.readFileSync(path.join(root, "assets/renderer-inject.js"), "utf8");

// 推荐配置必须把三组主题色用于可见组件，并只在首页显示主题文案。
assert.match(renderer, /setStyleProperty\(root, "--dream-skin-quote"/);
assert.match(css, /data-feature="game-source"\]::before[\s\S]*content: var\(--dream-skin-name/);
assert.match(css, /data-feature="game-source"\]::after[\s\S]*var\(--dream-skin-quote/);
assert.match(css, /aside\.app-shell-left-panel :is\(button, a\) svg[\s\S]*var\(--ds-secondary/);
assert.match(css, /\[aria-current="page"\][\s\S]*var\(--ds-highlight-rgb/);
assert.match(css, /main\.main-surface :is\(h1, h2, a\)[\s\S]*var\(--ds-accent/);

console.log("PASS: 推荐配置已覆盖首页文案与任务页三组主题色。");
