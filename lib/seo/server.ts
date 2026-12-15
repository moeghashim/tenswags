import {
  fetchArticleSitemapPage,
  fetchSitemapPage,
  fetchSitemapPagesCount,
} from "@/lib/shopify/operations/sitemap/server";
import type {
  ArticleSitemapPage,
  ShopifySitemapType,
  SitemapResource,
} from "@/lib/shopify/operations/sitemap/types";

export async function getShopifySitemapPagesCount(type: ShopifySitemapType): Promise<number> {
  return fetchSitemapPagesCount(type);
}

// Article pages are cursor-based.
async function getArticleSitemapPage(page: number): Promise<ArticleSitemapPage> {
  const previous = page > 1 ? await getArticleSitemapPage(page - 1) : null;
  if (page < 1 || (previous && !previous.hasNextPage)) {
    return { endCursor: null, hasNextPage: false, items: [] };
  }
  return fetchArticleSitemapPage(previous?.endCursor ?? null);
}

export async function getShopifySitemapPage(
  type: ShopifySitemapType,
  page: number,
): Promise<{ items: SitemapResource[] }> {
  const result =
    type === "ARTICLE"
      ? { items: (await getArticleSitemapPage(page)).items }
      : await fetchSitemapPage(type, page);
  return result;
}
