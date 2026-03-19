import { Button } from "@/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";
import { ProductCategory } from "../backend";
import type { Product } from "../backend.d";
import { useCart } from "../context/CartContext";

const categoryImages: Record<string, string> = {
  [ProductCategory.serum]: "/assets/generated/product-serum.dim_400x400.jpg",
  [ProductCategory.moisturizer]:
    "/assets/generated/product-moisturizer.dim_400x400.jpg",
  [ProductCategory.faceWash]:
    "/assets/generated/product-facewash.dim_400x400.jpg",
  [ProductCategory.sunscreen]:
    "/assets/generated/product-sunscreen.dim_400x400.jpg",
};

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const imageUrl = categoryImages[product.category] ?? product.imageUrl;
  const stars = Math.round(product.rating);

  const handleAddToCart = () => {
    addItem({
      productId: product.id.toString(),
      name: product.name,
      price: product.price,
      imageUrl,
    });
  };

  return (
    <div
      className="bg-white rounded-2xl border border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden group"
      data-ocid={`products.item.${index + 1}`}
    >
      <div className="relative overflow-hidden bg-beige aspect-square">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-body font-semibold text-foreground text-base mb-1 truncate">
          {product.name}
        </h3>
        <p className="font-body text-sm text-muted-foreground mb-2 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              className={`h-3.5 w-3.5 ${
                n <= stars
                  ? "fill-amber-400 text-amber-400"
                  : "fill-muted text-muted-foreground"
              }`}
            />
          ))}
          <span className="font-body text-xs text-muted-foreground ml-1">
            ({product.rating.toFixed(1)})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-bold text-forest">
            ${product.price.toFixed(2)}
          </span>
          <Button
            size="sm"
            className="bg-forest text-white hover:bg-forest/90 rounded-pill font-body text-xs gap-1.5 hover:scale-105 transition-transform"
            onClick={handleAddToCart}
            data-ocid={`products.add_to_cart.${index + 1}`}
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
