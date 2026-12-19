import { shopConfig } from "@/lib/config";
import { escapeMarkdown, markdownFrontmatter } from "@/lib/markdown";
import { markdownHeaders } from "@/lib/markdown/representation";

export function GET(): Response {
  const { description, name, url } = shopConfig.site;

  return new Response(
    `${markdownFrontmatter({ canonicalUrl: new URL("/", url).toString(), description, title: name })}

# ${escapeMarkdown(name)}

${escapeMarkdown(description)}

## Store design preview

Start a local [quote brief](${url}/#quote) with merch type, quantity, US ZIP and needed-by date. The preview does not submit the brief or confirm a price, proof cutoff, stock, or arrival. It does not place orders or accept payments.

[Explore merch ideas](${url}/#ideas) for event tees, team merchandise and welcome kits. Illustrations are concepts only.

---

*Locale: ${shopConfig.localization.locale}*`,
    {
      headers: {
        ...markdownHeaders({
          cacheControl: "private, no-store",
          pathname: "/",
        }),
        "X-Robots-Tag": "noindex, nofollow",
      },
    },
  );
}
