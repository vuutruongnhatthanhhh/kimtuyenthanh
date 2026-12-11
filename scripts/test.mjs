// VS Code trên Windows mở terminal với ổ đĩa viết thường ("d:\..."), khiến Vitest nạp trùng module.
// Chuẩn hóa đường dẫn trước khi gọi Vitest.
import { spawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import path from "node:path";

const root = realpathSync.native(process.cwd()).replace(/^[a-z]:/, (d) => d.toUpperCase());
const cli = path.join(root, "node_modules", "vitest", "vitest.mjs");
const { status } = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], { cwd: root, stdio: "inherit" });
process.exit(status ?? 1);
