import assert from "node:assert/strict";
import fs from "node:fs";

// 成功狀態必須直接回傳同一個操作 Token，不能只依賴背景監看器碰巧收到事件。
const script = fs.readFileSync(
  new URL("../scripts/start-dream-skin-macos.sh", import.meta.url),
  "utf8",
);

assert.match(
  script,
  /write_operation_state success "皮肤已应用" "\$OPERATION_TOKEN"[\s\S]{0,240}finish_client_operation "\$PORT" success "皮肤已应用" "\$OPERATION_TOKEN"/,
);

console.log("PASS: 成功狀態會直接通知目前 Renderer 並沿用原操作 Token。");
