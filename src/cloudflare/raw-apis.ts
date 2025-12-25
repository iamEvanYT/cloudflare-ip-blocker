const CLOUDFLARE_API_BASE = "https://api.cloudflare.com/client/v4";

interface CloudflareConfig {
  accountId: string;
  apiToken: string;
}

/**
 * List types supported by Cloudflare
 * @see https://developers.cloudflare.com/waf/tools/lists/lists-api/json-object/
 */
type ListKind = "ip" | "hostname" | "asn" | "redirect";

/**
 * Hostname object for hostname list items
 */
interface HostnameObject {
  url_hostname: string;
}

/**
 * Redirect object for Bulk Redirect List items
 * @see https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/reference/parameters/
 */
interface RedirectObject {
  source_url: string;
  target_url: string;
  status_code: 301 | 302 | 303 | 307 | 308;
  include_subdomains?: boolean;
  subpath_matching?: boolean;
  preserve_query_string?: boolean;
  preserve_path_suffix?: boolean;
}

/**
 * IP address list item
 * Supports IPv4, IPv6, and CIDR ranges
 */
interface IPListItem {
  id?: string;
  ip: string;
  comment?: string;
  created_on?: string;
  modified_on?: string;
}

/**
 * Hostname list item
 */
interface HostnameListItem {
  id?: string;
  hostname: HostnameObject;
  created_on?: string;
  modified_on?: string;
}

/**
 * ASN list item
 */
interface ASNListItem {
  id?: string;
  asn: number;
  comment?: string;
  created_on?: string;
  modified_on?: string;
}

/**
 * Redirect list item for Bulk Redirect Lists
 */
interface RedirectListItem {
  id?: string;
  redirect: RedirectObject;
  created_on?: string;
  modified_on?: string;
}

/**
 * Union type for all list item types
 */
type ListItem = IPListItem | HostnameListItem | ASNListItem | RedirectListItem;

/**
 * List object structure
 * @see https://developers.cloudflare.com/waf/tools/lists/lists-api/json-object/
 */
interface List {
  id: string;
  name: string;
  description?: string;
  kind: ListKind;
  num_items: number;
  num_referencing_filters: number;
  created_on: string;
  modified_on: string;
}

/**
 * Standard Cloudflare API response wrapper
 */
interface CloudflareAPIResponse<T> {
  success: boolean;
  errors: Array<{
    code: number;
    message: string;
  }>;
  messages: Array<{
    code: number;
    message: string;
  }>;
  result: T;
}

/**
 * Response for async list operations (create, update, delete items)
 */
interface ListOperationResult {
  operation_id: string;
}

/**
 * Pagination info for list responses
 */
interface ResultInfo {
  count: number;
  page: number;
  per_page: number;
  total_count: number;
}

/**
 * Response for creating/updating list items
 */
type CreateListItemsResponse = CloudflareAPIResponse<ListOperationResult>;

/**
 * Response for getting list items
 */
interface GetListItemsResponse extends CloudflareAPIResponse<ListItem[]> {
  result_info?: ResultInfo;
}

/**
 * Add items to a Cloudflare list
 * @param config - Cloudflare account configuration
 * @param listId - The ID of the list to add items to
 * @param items - Array of items to add to the list
 * @returns Response containing operation_id for tracking the async operation
 * @see https://developers.cloudflare.com/waf/tools/lists/lists-api/endpoints/
 */
export async function addItemToList<T extends ListItem = IPListItem>(
  config: CloudflareConfig,
  listId: string,
  items: T[]
): Promise<CreateListItemsResponse> {
  const url = `${CLOUDFLARE_API_BASE}/accounts/${config.accountId}/rules/lists/${listId}/items`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(items),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Failed to add items to list: ${response.status} ${response.statusText} - ${errorText}`
    );
  }

  return (await response.json()) as CreateListItemsResponse;
}

/**
 * Get items from a Cloudflare list
 * @param config - Cloudflare account configuration
 * @param listId - The ID of the list to fetch items from
 * @param search - Optional search query to filter items
 * @returns Response containing the list items
 * @see https://developers.cloudflare.com/waf/tools/lists/lists-api/endpoints/
 */
export async function getItemsInList<T extends ListItem = IPListItem>(
  config: CloudflareConfig,
  listId: string,
  search?: string
): Promise<GetListItemsResponse> {
  const searchParams = new URLSearchParams();
  if (search) {
    searchParams.set("search", search);
  }

  const queryString = searchParams.toString();
  const url = `${CLOUDFLARE_API_BASE}/accounts/${
    config.accountId
  }/rules/lists/${listId}/items${queryString ? `?${queryString}` : ""}`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${config.apiToken}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Failed to get list items: ${response.status} ${response.statusText} - ${errorText}`
    );
  }

  return (await response.json()) as GetListItemsResponse;
}

export type {
  CloudflareConfig,
  ListKind,
  HostnameObject,
  RedirectObject,
  IPListItem,
  HostnameListItem,
  ASNListItem,
  RedirectListItem,
  ListItem,
  List,
  CloudflareAPIResponse,
  ListOperationResult,
  ResultInfo,
  CreateListItemsResponse,
  GetListItemsResponse,
};
