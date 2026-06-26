import { createContext, useContext, useEffect, useState, useCallback } from "react";
import API from "../api";
import { useAuth } from "../utils/auth";

const CartContext = createContext(null);
const LOCAL_CART_KEY = "local_cart_items";

export function CartProvider({ children }) {
  const authenticated = useAuth();
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem(LOCAL_CART_KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [cartLoading, setCartLoading] = useState(true);
  const [error, setError] = useState(null);
  const [removedCartItemIds, setRemovedCartItemIds] = useState(() => {
    try {
      const saved = window.localStorage.getItem("removed_cart_item_ids");
      return new Set(JSON.parse(saved || "[]").map((id) => String(id)));
    } catch {
      return new Set();
    }
  });

  const persistRemovedCartItemIds = (ids) => {
    window.localStorage.setItem("removed_cart_item_ids", JSON.stringify([...ids]));
  };

  const persistLocalCart = (items) => {
    window.localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(items));
  };

  const readLocalCart = () => {
    try {
      return JSON.parse(window.localStorage.getItem(LOCAL_CART_KEY) || "[]");
    } catch {
      return [];
    }
  };

  const normalizeId = (value) => {
    if (value === undefined || value === null) return null;
    return String(value);
  };

  const extractCartItemId = (item) => {
    return normalizeId(
      item.id ||
    item.cart_item_id ||
    item.line_item_id ||
    item.product?.id ||
    item.product?.pk ||
    item.product_id ||
    item.product?.product_id ||
    null
    );
  };

  const mergeCartItems = (primaryItems, fallbackItems) => {
    const merged = [];
    const seenIds = new Set();

    [...primaryItems, ...fallbackItems].forEach((item) => {
      const itemId = extractCartItemId(item);
      if (!itemId || seenIds.has(itemId)) return;
      seenIds.add(itemId);
      merged.push(item);
    });

    return merged;
  };

  const normalizeCartProduct = (productOrId) => {
    if (productOrId && typeof productOrId === "object") {
      const productId = normalizeId(
        productOrId.id ||
        productOrId.pk ||
        productOrId.product_id ||
        productOrId.sku ||
        productOrId.slug
      );

      return {
        productId,
        item: {
          product_id: productId,
          product: productOrId,
          name: productOrId.name,
          price: productOrId.price,
          image: productOrId.image || productOrId.image_url,
        },
      };
    }

    const productId = normalizeId(productOrId);
    return {
      productId,
      item: {
        product_id: productId,
        product: { id: productId },
      },
    };
  };

  const addLocalCartItem = (productOrId, quantity = 1) => {
    const { productId, item } = normalizeCartProduct(productOrId);
    if (!productId) return false;

    let found = false;
    const localCart = readLocalCart();
    const nextCart = localCart.map((cartItem) => {
      if (extractCartItemId(cartItem) !== productId) return cartItem;
      found = true;
      const nextQuantity = (cartItem.quantity || cartItem.qty || cartItem.count || 0) + quantity;
      return {
        ...cartItem,
        ...item,
        quantity: nextQuantity,
        qty: nextQuantity,
        count: nextQuantity,
      };
    });

    const finalCart = found
      ? nextCart
      : [
          ...nextCart,
          {
            ...item,
            id: productId,
            quantity,
            qty: quantity,
            count: quantity,
          },
        ];

    persistLocalCart(finalCart);
    setCart(finalCart);
    return true;
  };

  const refreshCart = useCallback(async (removedIds = removedCartItemIds) => {
    if (!authenticated) {
      const localCart = readLocalCart();
      setCart(localCart.filter((item) => !removedIds.has(String(extractCartItemId(item)))));
      setCartLoading(false);
      return;
    }

    setCartLoading(true);
    try {
      const res = await API.get("/cart/");
      const data = res.data;
      let cartItems = [];

      if (Array.isArray(data)) {
        cartItems = data;
      } else if (Array.isArray(data?.items)) {
        cartItems = data.items;
      } else if (data?.items && typeof data.items === "object") {
        cartItems = Object.values(data.items);
      } else if (Array.isArray(data?.cart)) {
        cartItems = data.cart;
      } else if (data?.cart && typeof data.cart === "object") {
        cartItems = Object.values(data.cart);
      } else if (Array.isArray(data?.results)) {
        cartItems = data.results;
      } else if (data?.items) {
        cartItems = [data.items];
      } else if (data?.cart) {
        cartItems = [data.cart];
      }

      const filteredCartItems = cartItems.filter(
        (item) => !removedIds.has(String(extractCartItemId(item)))
      );

      const localCart = readLocalCart().filter(
        (item) => !removedIds.has(String(extractCartItemId(item)))
      );
      const mergedCartItems = mergeCartItems(filteredCartItems, localCart);

      setCart(mergedCartItems);
      persistLocalCart(mergedCartItems);
      setError(null);
    } catch (err) {
      console.error("Error fetching cart:", err);
      const localCart = readLocalCart();
      setCart(localCart.filter((item) => !removedIds.has(String(extractCartItemId(item)))));
      setError(err);
    } finally {
      setCartLoading(false);
    }
  }, [authenticated, removedCartItemIds]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = async (productOrId, quantity = 1) => {
    const { productId } = normalizeCartProduct(productOrId);
    const localSuccess = addLocalCartItem(productOrId, quantity);

    if (localSuccess) {
      let nextRemovedIds = removedCartItemIds;

      if (productId && removedCartItemIds.has(productId)) {
        nextRemovedIds = new Set(removedCartItemIds);
        nextRemovedIds.delete(productId);
        persistRemovedCartItemIds(nextRemovedIds);
        setRemovedCartItemIds(nextRemovedIds);
      }

      if (!authenticated) {
        alert("Added to Cart");
        return true;
      }

      try {
        try {
          await API.post("/cart/add/", { product_id: productId, quantity });
        } catch (err) {
          if (![400, 422].includes(err?.response?.status)) throw err;
          await API.post("/cart/add/", { product: productId, quantity });
        }
        await refreshCart(nextRemovedIds);
      } catch (err) {
        console.error("Backend add to cart failed; kept item locally:", err?.response?.data || err);
      }

      alert("Added to Cart");
      return true;
    }

    return false;
  };

  const updateItem = async (itemId, quantity) => {
  const normalizedId = normalizeId(itemId);

  setCart((prev) => {
    const updated = prev.map((item) => {
      if (extractCartItemId(item) !== normalizedId) return item;

      return {
        ...item,
        quantity,
        qty: quantity,
        count: quantity,
      };
    });

    persistLocalCart(updated);
    return updated;
  });

  try {
    await API.patch("/cart/update/", {
      item_id: itemId,
      quantity,
    });

    await refreshCart();
    return true;
  } catch (err) {
    console.error(err);
    return false;
  }
};

  const removeItem = async (productId) => {
    const normalizedProductId = normalizeId(productId);

    setCart((prevCart) => {
      const nextCart = prevCart.filter((item) => extractCartItemId(item) !== normalizedProductId);
      persistLocalCart(nextCart);
      return nextCart;
    });
    setRemovedCartItemIds((prevIds) => {
      const next = new Set(prevIds);
      next.add(normalizedProductId);
      persistRemovedCartItemIds(next);
      return next;
    });

    try {
      await API.delete(`/cart/remove/${itemId}/`);
      await refreshCart();
      return true;
    } catch (err) {
      if (err?.response?.status === 404) {
        return true;
      }
      console.error("Failed to remove cart item:", err);
      return false;
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || item.qty || item.count || 0), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartLoading,
        error,
        refreshCart,
        addItem,
        updateItem,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
