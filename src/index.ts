import { banIPs } from "./cloudflare";

const result = await banIPs(["10.0.0.1"], "Test comment");
console.log(result);
