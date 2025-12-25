# Setting up a new Cloudflare IP Blocker

## Step 1: Creating the Block Rule & IP List in Cloudflare

1. Login to [Cloudflare's Dashboard](https://dash.cloudflare.com/)
2. Select the account you want to use
3. Select the domain you want to use
4. Expand the "Security" section and select "Settings"
5. Search for "IP lists", which will redirect you to `https://dash.cloudflare.com/<account-id>/configurations/lists`
6. Create an IP list with the name you want to use
7. Go back to your domain's "Security" section and select "Security Rules"
8. Create a new "Custom Rule"
9. When incoming requests match "IP Source Address" "is in list" your list name, then block the request.
10. Deploy the rule.

## Step 2: Getting Cloudflare API Credentials

1. Login to [Cloudflare's Dashboard](https://dash.cloudflare.com/)
2. Navigate to `https://dash.cloudflare.com/<account-id>/api-tokens`
3. Create a new API token with the "Account", "Account Filter Lists", "Edit" permission.
4. Find the list ID & account ID from the URL of the page. (Warning: **IT IS NOT THE SAME AS THE ID SHOWN IN THE PAGE ITSELF**)
5. Put them into Environment Variables as `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`
