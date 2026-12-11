// 生成 Assetrackly 激活码（与 src/stores/member.ts 的校验规则完全一致）
// 用法：
//   node scripts/generate-licenses.mjs <数量> permanent <输出文件>     # 永久码
//   node scripts/generate-licenses.mjs <数量> 20271231 <输出文件>     # 限时码（到期日 YYYYMMDD）
// 示例：
//   node scripts/generate-licenses.mjs 200 permanent licenses-pro.txt
import { writeFileSync } from "node:fs";

const SECRET = "PROTO-BUILDER-2026"; // 必须与 src/stores/member.ts 保持一致

// djb2 哈希，同 member.ts
function hash(input) {
  let h = 5381;
  for (let i = 0; i < input.length; i++) {
    h = ((h << 5) + h + input.charCodeAt(i)) >>> 0;
  }
  return h.toString(36);
}

function signature(code, exp) {
  return hash(SECRET + code + exp).slice(0, 6).padStart(6, "0");
}

function randomCode(len = 8) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let s = "";
  for (let i = 0; i < len; i++) {
    s += chars[Math.floor(Math.random() * chars.length)];
  }
  return s;
}

function genLicense(exp) {
  const code = randomCode(8);
  const sig = signature(code, exp).toUpperCase();
  return `PB-${code}-${sig}${exp ? "-" + exp : ""}`;
}

const count = Number(process.argv[2]) || 200;
const expArg = process.argv[3] || "permanent";
const exp = expArg === "permanent" ? "" : expArg;
const outFile = process.argv[4] || "licenses.txt";

const set = new Set();
while (set.size < count) {
  set.add(genLicense(exp));
}

writeFileSync(outFile, [...set].join("\n") + "\n", "utf8");
console.log(
  `已生成 ${count} 个${exp ? "限时(" + exp + ")" : "永久"}激活码 -> ${outFile}`
);
