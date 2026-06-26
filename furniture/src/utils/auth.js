import { useNavigate } from "react-router-dom";

/**
 * Custom hook to check if user is authenticated
 * Returns true if access token exists in localStorage
 */
export const useAuth = () => {
  const token = localStorage.getItem("access");
  return !!token;
};

/**
 * Helper function to handle add-to-cart with auth check
 * Redirects to login if user is not authenticated
 */
export const handleAddToCart = async (
  productId,
  quantity,
  API,
  navigate
) => {
  const token = localStorage.getItem("access");

  if (!token) {
    alert("Please log in to add items to your cart");
    navigate("/login");
    return false;
  }

  try {
    const payloads = [
      { product_id: productId, quantity },
      { product: productId, quantity },
    ];

    let response;
    let lastError;

    for (const payload of payloads) {
      try {
        response = await API.post("/cart/add/", payload);
        lastError = null;
        break;
      } catch (error) {
        lastError = error;
        const status = error?.response?.status;
        if (![400, 422].includes(status)) {
          throw error;
        }
      }
    }

    if (lastError) {
      throw lastError;
    }

    alert("Added to Cart");
    return response?.data || true;
  } catch (err) {
    console.error("Add to cart failed:", err?.response?.status, err?.response?.data || err);

    if (err?.response?.status === 401) {
      // Token is invalid or expired
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      alert("Session expired. Please log in again.");
      navigate("/login");
    } else {
      alert("Failed to add to cart. Please try again.");
    }

    return false;
  }
};
