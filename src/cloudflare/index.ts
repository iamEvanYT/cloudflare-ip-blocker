import { env } from "./env";
import * as cloudflare from "./raw-apis";

function craftCloudflareConfig(): cloudflare.CloudflareConfig {
  return {
    accountId: env.CLOUDFLARE_ACCOUNT_ID,
    apiToken: env.CLOUDFLARE_API_TOKEN,
  };
}

export async function banIPs(ips: string[], comment?: string) {
  const config = craftCloudflareConfig();
  const items: cloudflare.IPListItem[] = ips.map((ip) => ({
    ip,
    comment,
  }));

  const result = await cloudflare.addItemToList(
    config,
    env.CLOUDFLARE_LIST_ID,
    items
  );
  return result;
}
