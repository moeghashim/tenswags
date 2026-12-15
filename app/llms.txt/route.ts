export function GET(): Response {
  return new Response(
    "# TenSwags\n\nStorefront preview for custom merchandise made to order. No agent purchasing or MCP capabilities are advertised in this preview.\n",
    {
      headers: {
        "Cache-Control": "private, no-store",
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
      },
    },
  );
}
