import API from "../api";

export const updateCartQuantity = async (productId, quantity) => {
  return API.post("/cart/update/", {
    product_id: productId,
    quantity,
  });
};

export const removeCartItem = async (productId) => {
  return API.post("/cart/remove/", {
    product_id: productId,
  });
};
