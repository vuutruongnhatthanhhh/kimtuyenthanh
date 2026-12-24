"use server";

import { createHmac } from "node:crypto";
import { z } from "zod";
import { TOO_MANY, rateLimit } from "@/lib/security/rate-limit";
import { getSession } from "@/lib/supabase/server";
import { PACKAGES, hasUnlimited, type ModuleId, type PackageId, type UnlockState, type Wallet } from "./plans";
import { createOrder, type CheckoutResult } from "./server/orders";

const MODULES: readonly ModuleId[] = ["tu-vi", "bat-tu", "than-so-hoc", "chiem-tinh", "tinh-duyen", "tarot", "kinh-dich", "phong-thuy", "van-phong", "sim-so", "bien-so-xe", "dat-ten-goi-y", "dat-ten-phan-tich", "ngay-tot", "van-han"];
const input = z.object({ module: z.enum(MODULES as [ModuleId, ...ModuleId[]]), hash: z.string().regex(/^[0-9a-f]{64}$/) });

/**
 * Trình duyệt chỉ gửi mã SHA-256 của dữ liệu đã nhập. Máy chủ băm thêm một lần bằng khóa bí mật và mã tài khoản
 * trước khi lưu, nên từ bảng unlocks không dò ngược ra được ngày sinh.
 */
function fingerprint(userId: string, module: string, hash: string) {
  const secret = process.env.UNLOCK_SECRET?.trim();
  return secret ? createHmac("sha256", secret).update(`${userId}:${module}:${hash}`).digest("hex") : null;
}

async function readWallet(supabase: NonNullable<Awaited<ReturnType<typeof getSession>>["supabase"]>): Promise<Wallet> {
  const { data } = await supabase.from("credit_accounts").select("balance, unlimited_until").maybeSingle();
  return { balance: data?.balance ?? 0, unlimitedUntil: data?.unlimited_until ?? null };
}

export async function getWallet(): Promise<Wallet | null> {
  const { supabase, user } = await getSession();
  if (!supabase || !user) return null;
  return readWallet(supabase);
}

/** Kết quả này đã mở chưa? Có gói tháng còn hạn thì luôn mở. Không trừ gì. */
export async function checkUnlock(module: string, hash: string): Promise<UnlockState> {
  const parsed = input.safeParse({ module, hash });
  if (!parsed.success) return { status: "unavailable" };
  const { supabase, user } = await getSession();
  if (!supabase) return { status: "unavailable", error: "Tài khoản chưa được cấu hình trên website này." };
  if (!user) return { status: "guest" };
  const fp = fingerprint(user.id, parsed.data.module, parsed.data.hash);
  if (!fp) return { status: "unavailable", error: "Chức năng mở kết quả chưa được cấu hình." };
  const [wallet, found] = await Promise.all([
    readWallet(supabase),
    supabase.from("unlocks").select("id").eq("module", parsed.data.module).eq("fingerprint", fp).maybeSingle(),
  ]);
  return { status: found.data || hasUnlimited(wallet) ? "unlocked" : "locked", wallet };
}

/** Mở kết quả: dùng gói tháng nếu còn hạn, không thì trừ 1 lượt. Đã mở trước đó thì không trừ. */
export async function unlockResult(module: string, hash: string): Promise<UnlockState> {
  if (!(await rateLimit("unlock", 30, 60_000))) return { status: "locked", error: TOO_MANY };
  const parsed = input.safeParse({ module, hash });
  if (!parsed.success) return { status: "unavailable" };
  const { supabase, user } = await getSession();
  if (!supabase) return { status: "unavailable", error: "Tài khoản chưa được cấu hình trên website này." };
  if (!user) return { status: "guest" };
  const fp = fingerprint(user.id, parsed.data.module, parsed.data.hash);
  if (!fp) return { status: "unavailable", error: "Chức năng mở kết quả chưa được cấu hình." };
  const { data, error } = await supabase.rpc("spend_unlock", { p_module: parsed.data.module, p_fingerprint: fp });
  const wallet = await readWallet(supabase);
  if (error) return { status: "locked", wallet, error: "Chưa mở được. Vui lòng thử lại." };
  if (data === "no_credit") return { status: "locked", wallet, error: "Bạn đã hết lượt." };
  if (data === "guest") return { status: "guest" };
  if (data === "invalid") return { status: "unavailable" };
  return { status: "unlocked", wallet };
}

const pkgIds = PACKAGES.map((p) => p.id) as [PackageId, ...PackageId[]];

export async function startCheckout(pkg: string): Promise<CheckoutResult & { needLogin?: boolean }> {
  if (!(await rateLimit("checkout", 10, 60_000))) return { ok: false, error: TOO_MANY };
  const parsed = z.enum(pkgIds).safeParse(pkg);
  if (!parsed.success) return { ok: false, error: "Gói không hợp lệ." };
  const { supabase, user } = await getSession();
  if (!supabase) return { ok: false, error: "Tài khoản chưa được cấu hình trên website này." };
  if (!user) return { ok: false, error: "Bạn cần đăng nhập để mua lượt.", needLogin: true };
  return createOrder(user.id, parsed.data);
}
