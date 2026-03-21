/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

// Configure axios defaults
axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

// You can also add an interceptor for debugging
axios.interceptors.request.use(request => {
  console.log('Starting Request:', request.method, request.url);
  console.log('With Credentials:', request.withCredentials);
  return request;
});

axios.interceptors.response.use(
  response => {
    console.log('Response:', response.status, response.config.url);
    return response;
  },
  error => {
    console.error('Response Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);

  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState([]);
  const [cartItems, setCartItems] = useState({});

  // fetch seller status
  const fetchSeller = async () => {
    try {
      const { data } = await axios.get("/api/v1/seller/is-auth", {
        withCredentials: true,
      });

      if (data.success) {
        setIsSeller(true);
      } else {
        setIsSeller(false);
      }
    } catch (error) {
      console.error("Error fetching seller auth:", error);
      setIsSeller(false);
    }
  };

  // fetch user status
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/v1/user/is-auth", {
        withCredentials: true,
      });

      if (data.success) {
        setUser(data.user);
        setCartItems(data.user.cartItems);
      }
    } catch (error) {
      console.error("Error fetching user auth:", error);
      setUser(null);
    }
  };

  /* ---------------- FETCH PRODUCTS ---------------- */
  const fetchProducts = async () => {
    try {
      const { data } = await axios.get("/api/v1/product/list");

      if (data.success) {
        setProducts(data.products);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchSeller();
    fetchProducts();
  }, []);

  useEffect(() => {
    const updateCart = async () => {
      try {
        const { data } = await axios.post("/api/v1/cart/update", {
          userId: user._id,
          cartItems,
        });

        if (!data.success) {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error.message);
      }
    };

    if (user) {
      updateCart();
    }
  }, [cartItems]);

  /* ---------------- LOAD CART FROM LOCAL STORAGE ---------------- */
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
  }, []);

  /* ---------------- SAVE CART TO LOCAL STORAGE ---------------- */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  /* ---------------- USER AUTH ---------------- */
  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/v1/user/logout");

      if (data.success) {
        toast.success(data.message);
        setUser(null);
        navigate("/");
      } else {
        toast.success(data.message);
      }
    } catch (error) {
      console.error("Error logging out user:", error);
      toast.success(error.message);
    }
  };

  /* ---------------- CART FUNCTIONS ---------------- */

  const addToCart = (productId) => {
    const product = products.find((p) => p._id === productId);

    setCartItems((prevCart) => {
      const updatedCart = { ...prevCart };
      if (updatedCart[productId]) {
        updatedCart[productId] += 1;
      } else {
        updatedCart[productId] = 1;
      }

      toast.success(`${product?.name || "Item"} added to cart`);
      return updatedCart;
    });
  };

  const updateCartQuantity = (productId, quantity) => {
    const product = products.find((p) => p._id === productId);

    setCartItems((prevCart) => {
      const updatedCart = { ...prevCart };
      if (quantity <= 0) {
        delete updatedCart[productId];
        toast.error(`${product?.name || "Item"} removed from cart`);
      } else {
        updatedCart[productId] = quantity;
        toast.success(`${product?.name || "Item"} quantity updated `);
      }
      return updatedCart;
    });
  };

  const removeFromCart = (productId) => {
    const product = products.find((p) => p._id === productId);

    setCartItems((prevCart) => {
      const updatedCart = { ...prevCart };

      if (!updatedCart[productId]) return prevCart;

      if (updatedCart[productId] === 1) {
        delete updatedCart[productId];
        toast.error(`${product?.name || "Item"} removed from cart`);
      } else {
        updatedCart[productId] -= 1;
        toast(`${product?.name || "Item"} removed from cart`);
      }

      return updatedCart;
    });
  };

  const clearCart = () => {
    setCartItems({});
    toast("Cart cleared ");
  };

  /* ---------------- CART TOTAL ITEMS ---------------- */
  const getCartCount = () => {
    return Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
  };

  /* ---------------- CART TOTAL PRICE ---------------- */
  const getCartAmount = () => {
    let total = 0;
    for (const itemId in cartItems) {
      const product = products.find((p) => p._id === itemId);
      if (product) total += product.price * cartItems[itemId];
    }
    return total;
  };

  /* ---------------- CONTEXT VALUE ---------------- */
  const value = {
    user,
    setUser,
    login,
    logout,
    navigate,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    fetchProducts,
    cartItems,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    getCartCount,
    getCartAmount,
    searchQuery,
    setSearchQuery,
    setCartItems,
    axios,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

/* ---------------- CUSTOM HOOK ---------------- */
export const useAppContext = () => {
  return useContext(AppContext);
};
