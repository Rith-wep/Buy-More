import { configureStore } from "@reduxjs/toolkit";
import { cartReducer } from "./cartReducer";
import { ProductReducer } from "./ProductReducer";
import { authReducer } from "./authReducer";
import { ordersReducer } from "./ordersReducer";
import errorReducer from "./errorReducer";
import categoryReducer from "./categoryReducer";
import wishlistReducer from "./wishlistSlice";
import checkoutReducer from "./checkoutReducer";




/* ================= CART FROM STORAGE ================= */
const cartFromStorage = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : [];

/* ================= AUTH FROM STORAGE ================= */
const authFromStorage = localStorage.getItem("auth")
  ? JSON.parse(localStorage.getItem("auth"))
  : null;

/* ================= WISHLIST FROM STORAGE ================= */
const wishlistFromStorage = localStorage.getItem("wishlist")
  ? JSON.parse(localStorage.getItem("wishlist"))
  : [];

/* ================= CHECKOUT FROM STORAGE ================= */
const checkoutFromStorage = localStorage.getItem("checkout")
  ? JSON.parse(localStorage.getItem("checkout"))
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
  wishlist: {
    items: wishlistFromStorage,
  },
  checkout: {
    addressBook: checkoutFromStorage?.addressBook || [],
    selectedAddressId: checkoutFromStorage?.selectedAddressId || null,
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
    category: categoryReducer,
    wishlist: wishlistReducer,
    checkout: checkoutReducer,
  },
  preloadedState,
});

/* ================= PERSIST CART + AUTH + WISHLIST + CHECKOUT ================= */
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem("cart", JSON.stringify(state.carts.cart));
  localStorage.setItem("wishlist", JSON.stringify(state.wishlist.items));
  localStorage.setItem(
    "checkout",
    JSON.stringify({
      addressBook: state.checkout.addressBook,
      selectedAddressId: state.checkout.selectedAddressId,
    })
  );

  localStorage.setItem(
    "auth",
    JSON.stringify({
      user: state.auth.user,
      token: state.auth.token,
    })
  );
});

export default store;
