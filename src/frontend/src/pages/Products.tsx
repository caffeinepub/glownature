import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { SkinType } from "../backend";
import { ProductCard } from "../components/ProductCard";
import { useGetAllProducts } from "../hooks/useQueries";

const filters: { label: string; value: SkinType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Oily Skin", value: SkinType.oily },
  { label: "Dry Skin", value: SkinType.dry },
  { label: "Sensitive Skin", value: SkinType.sensitive },
];

const skeletonKeys = ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"];

export function Products() {
  const [activeFilter, setActiveFilter] = useState<SkinType | "all">("all");
  const { data: products = [], isLoading } = useGetAllProducts();

  const filtered =
    activeFilter === "all"
      ? products
      : products.filter(
          (p) => p.skinType === activeFilter || p.skinType === SkinType.all,
        );

  return (
    <main className="min-h-screen">
      <div className="bg-beige py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl font-bold text-foreground mb-4">
            Our Products
          </h1>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Explore our full range of natural skincare solutions crafted for
            every skin type.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          className="flex flex-wrap gap-3 mb-10"
          data-ocid="products.filter.tab"
        >
          {filters.map((f) => (
            <button
              type="button"
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-5 py-2 rounded-pill font-body text-sm font-medium transition-all ${
                activeFilter === f.value
                  ? "bg-sage text-forest shadow-xs"
                  : "bg-beige text-muted-foreground hover:bg-sage/60 hover:text-forest"
              }`}
              data-ocid={`products.filter_${f.value}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-ocid="products.loading_state"
          >
            {skeletonKeys.map((k) => (
              <div key={k} className="rounded-2xl overflow-hidden">
                <Skeleton className="aspect-square" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-full" />
                  <Skeleton className="h-8 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="products.empty_state"
          >
            <p className="font-display text-2xl mb-2">No products found</p>
            <p className="font-body text-sm">
              Try a different skin type filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
