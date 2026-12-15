import type { ProductRecommendationIntent } from "@shopify/hydrogen/storefront-api-types";

import type { CommerceLocale } from "@/lib/config/types";
import type {
  ProductBundleRelationships,
  ProductCard,
  ProductDetails,
  ProductPage,
} from "@/lib/product/types";
import {
  fetchBundleRelationships,
  fetchProduct,
  fetchProductRecommendations,
  fetchSearchIndexProducts,
} from "@/lib/shopify/operations/products/server";
import type { SearchIndexProductsParams } from "@/lib/shopify/operations/products/types";

export async function getProduct(params: {
  handle: string;
  locale?: CommerceLocale;
}): Promise<ProductDetails | undefined> {
  const product = await fetchProduct(params);
  return product;
}

export async function getBundleRelationships(params: {
  locale?: CommerceLocale;
  productId: string;
  variantId: string;
}): Promise<ProductBundleRelationships> {
  const relationships = await fetchBundleRelationships(params);
  return relationships;
}

// Cursor-paginated browse reads stay uncached in lib/collections/server.ts; this serves fixed grids only.
export async function getSearchIndexProducts(
  params: SearchIndexProductsParams,
): Promise<ProductPage> {
  const result = await fetchSearchIndexProducts(params);
  return result;
}

export async function getProductRecommendations({
  productId: _productId,
  ...params
}: {
  handle: string;
  intent: ProductRecommendationIntent;
  locale?: CommerceLocale;
  productId: string;
}): Promise<ProductCard[]> {
  const products = await fetchProductRecommendations(params);
  return products;
}
