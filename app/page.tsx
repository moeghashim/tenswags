import type { Metadata } from "next";

import { Page } from "@/components/ui/page";

export const metadata: Metadata = {
  description: "A preview of custom merchandise made to order.",
  robots: { follow: false, index: false },
  title: "TenSwags Storefront Preview",
};

export default function HomePage() {
  return (
    <Page className="pt-0">
      <section className="mx-auto flex min-h-96 max-w-3xl flex-col items-center justify-center gap-4 px-6 py-16 text-center">
        <p className="text-sm font-semibold">Storefront preview</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">TenSwags</h1>
        <p className="max-w-md text-base">
          Custom merchandise made to order. We’re sourcing our first products; the catalog is not
          open for orders yet.
        </p>
      </section>
    </Page>
  );
}
