import { configureStore } from "@reduxjs/toolkit";
import { cartReducer } from "./cartReducer";
import { ProductReducer } from "./ProductReducer";
import { authReducer } from "./authReducer";
import { ordersReducer } from "./ordersReducer";
import errorReducer from "./errorReducer";
import categoryReducer from "./categoryReducer";




/* ================= CART FROM STORAGE ================= */
const cartFromStorage = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : [];

/* ================= AUTH FROM STORAGE ================= */
const authFromStorage = localStorage.getItem("auth")
  ? JSON.parse(localStorage.getItem("auth"))
  : null;

/* ================= PRELOADED STATE ================= */
const preloadedState = {
  carts: {
    cart: cartFromStorage,
    totalPrice: 0,
    cartId: null,
  },
  auth: {
    user: authFromStorage?.user || null,
    token: authFromStorage?.token || null,
    isAuthenticated: !!authFromStorage,
  },
};

/* ================= STORE ================= */
export const store = configureStore({
  reducer: {
    products: ProductReducer,
    carts: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
    errors: errorReducer,
    category: categoryReducer
  },
  preloadedState,
});

/* ================= PERSIST CART + AUTH ================= */
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem("cart", JSON.stringify(state.carts.cart));

  localStorage.setItem(
    "auth",
    JSON.stringify({
      user: state.auth.user,
      token: state.auth.token,
    })
  );
});

export default store;
