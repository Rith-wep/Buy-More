// ADD TO CART (STOCK SAFE)
export const addToCart = (data, quantity, toast) => (dispatch, getState) => {
  if (quantity <= 0) {
    toast.error("Invalid quantity");
    return;
  }

  const state = getState();

  const products = state.products?.products || [];
  const cartItems = state.carts?.cart || [];

  const currentProduct = products.find(
    (item) => item.productId === data.productId
  );

  if (!currentProduct) {
    toast.error("Product not found");
    return;
  }

  const cartItem = cartItems.find(
    (item) => item.productId === data.productId
  );

  const totalQty = cartItem
    ? cartItem.quantity + quantity
    : quantity;

  if (totalQty > currentProduct.stock) {
    toast.error("Not enough stock available");
    return;
  }

  dispatch({
    type: "ADD_TO_CART",
    payload: {
      ...data,
      quantity,
    },
  });

  toast.success("Added to cart");

  localStorage.setItem(
    "cartItem",
    JSON.stringify(state.carts.cart)
  );
};



export const increaseQtyAction = (productId, toast) => (dispatch, getState) => {
  const state = getState();

  const products = state.products?.products || [];
  const cartItems = state.carts?.cart || [];

  const cartItem = cartItems.find(
    (item) => item.productId === productId
  );

  const currentProduct = products.find(
    (item) => item.productId === productId
  );

  if (!cartItem || !currentProduct) return;

  if (cartItem.quantity >= currentProduct.stock) {
    toast.error("Stock limit reached");
    return;
  }

  dispatch({
    type: "INCREASE_QTY",
    payload: productId,
  });
};



// DECREASE QTY
export const decreaseQtyAction = (productId) => (dispatch) => {
  dispatch({
    type: "DECREASE_QTY",
    payload: productId,
  });
};



// REMOVE FROM CART
export const removeFromCart = (productId) => (dispatch) => {
  dispatch({
    type: "REMOVE_FROM_CART",
    payload: productId,
  });
};



// CLEAR CART
export const clearCart = () => (dispatch) => {
  dispatch({ type: "CLEAR_CART" });
  localStorage.removeItem("cartItem");
};
