import "server-only";
import { PayOS } from "@payos/node";

let client: PayOS | null | undefined;

/** Client payOS. Trả null khi chưa có đủ biến môi trường, để build và các trang khác vẫn chạy. */
export function getPayOS(): PayOS | null {
  if (client !== undefined) return client;
  const clientId = process.env.PAYOS_CLIENT_ID?.trim();
  const apiKey = process.env.PAYOS_API_KEY?.trim();
  const checksumKey = process.env.PAYOS_CHECKSUM_KEY?.trim();
  client = clientId && apiKey && checksumKey ? new PayOS({ clientId, apiKey, checksumKey }) : null;
  return client;
}
