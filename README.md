# Cloudflare IP Blocker

A TypeScript boilerplate for managing IP blocklists using the Cloudflare Lists API. Built with Bun for fast, efficient IP blocking automation.

## Features

- 🚀 **Simple API** - Easy-to-use functions for blocking IPs
- 🔒 **Type-Safe** - Full TypeScript support with comprehensive types
- ⚡ **Fast** - Built with Bun runtime
- 📦 **Cloudflare Lists API** - Direct integration with Cloudflare's WAF
- 🎯 **Flexible** - Support for IP addresses, CIDR ranges, hostnames, and ASNs

## Dependencies Installation

```bash
bun install
```

## Quick Start

### 1. Setup Cloudflare

Before using this library, you need to set up your Cloudflare account. See [SETUP.md](./SETUP.md) for detailed instructions on:

- Creating an IP list in Cloudflare
- Setting up security rules
- Getting your API credentials

### 2. Configure Environment Variables

Create a `.env` file or set the following environment variables:

```bash
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_API_TOKEN=your_api_token
CLOUDFLARE_LIST_ID=your_list_id
```

### 3. Update index.ts

Remove the template code in `src/index.ts` and replace it with your own.

Example:

```typescript
import { banIPs } from "./cloudflare";

// Block a single IP
await banIPs(["192.0.2.1"], "Malicious actor");

// Block multiple IPs
await banIPs(
  ["198.51.100.0/24", "203.0.113.42", "2001:db8::1"],
  "Spam network"
);

// Block without comment
await banIPs(["10.0.0.1"]);
```

## Type Definitions

The library includes comprehensive TypeScript types based on the [official Cloudflare API documentation](https://developers.cloudflare.com/waf/tools/lists/lists-api/):

- `IPListItem` - IP address list items
- `HostnameListItem` - Hostname list items
- `ASNListItem` - ASN list items
- `RedirectListItem` - Bulk redirect list items
- `CloudflareAPIResponse<T>` - Standard API response wrapper
- And more...

## Running the Project

```bash
bun run start
```

## Development

This project uses:

- [Bun](https://bun.sh) - Fast JavaScript runtime
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [arkenv](https://arktype.io/docs/ecosystem#arkenv) - Environment variable validation

## API Rate Limits

Be aware of Cloudflare's rate limits:

- Maximum 1,000,000 list item modifications per 12 hours
- Maximum 30,000 API requests per 12 hours

See the [Cloudflare documentation](https://developers.cloudflare.com/waf/tools/lists/lists-api/) for more details.

## Resources

- [Cloudflare Lists API Documentation](https://developers.cloudflare.com/waf/tools/lists/lists-api/)
- [Cloudflare Lists API Endpoints](https://developers.cloudflare.com/waf/tools/lists/lists-api/endpoints/)
- [Cloudflare API JSON Objects](https://developers.cloudflare.com/waf/tools/lists/lists-api/json-object/)

## License

This project was created using `bun init` in bun v1.3.5.
