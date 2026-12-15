# Cloudflare Workers preview

TenSwags uses Shopify for catalog, cart and hosted checkout. The storefront runs on a
separate Cloudflare Worker. This configuration has no custom-domain routes; leave
production DNS unchanged until the preview passes the checks below.

1. In Cloudflare Workers & Pages, import this repository and select the Cloudflare
   preview branch. Use a Worker, not a Pages project.
2. Use Node.js 26 as required by the starter and the pnpm version pinned in
   package.json. Configure the build command as `pnpm cf:build` and the deploy
   command as `pnpm exec wrangler deploy`. The deploy command assumes the build
   already ran.
3. Add the three required Shopify values from .env.example as **build** environment
   variables. The starter reads Shopify while generating pages, so runtime-only
   variables are not enough. Use a public Storefront API token for a dedicated
   Headless channel, not an Admin API token. Do not commit real environment files.
4. Publish only a test product to the Headless channel for the first check. Verify
   a collection page, predictive search, add-to-cart, quantity updates, and checkout
   redirect on the Worker URL. Stop before placing a real order. Customer account
   integration and the optional agent are disabled in the starter.

For a local Cloudflare runtime check, provide the build variables in your shell
and run `pnpm cf:build` then `pnpm cf:preview`. The adapter's support for Next.js
proxy.ts is experimental; a successful build alone is not enough to verify the cart.

The preview branch renders Shopify pages per request without Next.js Cache Components
because staged renders hung in the Workers runtime. The cart stays request-scoped.
Reassess catalog caching before production traffic.

A `workers.dev` URL is public by default. Before using any nonpublic catalog data,
protect the Worker and alternate version URLs with Cloudflare Access and verify
signed-out requests to the home page and a deep product link cannot reach the app.
Use an isolated Headless publication and verify that no old-store product appears.

Set `NEXT_PUBLIC_SITE_URL` to the exact protected Worker origin for metadata.
The preview homepage and llms.txt do not advertise ordering or agent checkout.
