import { Button } from "@/components/ui/button";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={() => setIsOpen(false)}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col"
            data-ocid="cart.sheet"
          >
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Your Cart
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                data-ocid="cart.close_button"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-full text-center gap-3"
                  data-ocid="cart.empty_state"
                >
                  <ShoppingBag className="h-12 w-12 text-muted-foreground opacity-40" />
                  <p className="font-body text-muted-foreground">
                    Your cart is empty
                  </p>
                  <Button
                    variant="outline"
                    className="border-forest text-forest hover:bg-forest hover:text-white rounded-pill"
                    onClick={() => setIsOpen(false)}
                  >
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                items.map((item, idx) => (
                  <div
                    key={item.productId}
                    className="flex gap-3 items-start"
                    data-ocid={`cart.item.${idx + 1}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-medium text-sm text-foreground truncate">
                        {item.name}
                      </p>
                      <p className="font-body text-forest font-semibold text-sm mt-0.5">
                        ${item.price.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                          data-ocid={`cart.minus_button.${idx + 1}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-body text-sm w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          className="w-6 h-6 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
                          data-ocid={`cart.plus_button.${idx + 1}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      data-ocid={`cart.delete_button.${idx + 1}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-body font-medium text-foreground">
                    Total
                  </span>
                  <span className="font-display text-xl font-bold text-forest">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <Button
                  className="w-full bg-forest text-white hover:bg-forest/90 rounded-pill font-body font-medium"
                  onClick={() => {
                    toast.success("Checkout coming soon!", {
                      description: "We're working on it!",
                    });
                  }}
                  data-ocid="cart.confirm_button"
                >
                  Checkout
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
