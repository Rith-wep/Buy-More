export const addToCart = (data, qty, toast) => (dispatch, getState) => {
  // Find the product in the cart
  const { products} = getState.products;
  const getProduct = products.find(item => item.productId === data.productId);

  // check for stock availability
  const isAvailable = getProduct.stock >= qty;

  if (!isAvailable) {
    toast.success("Sorry, the requested quantity is not available in stock.");
    return;
  }
  if (isAvailable) {
    dispatch({
      type: "ADD_TO_CART",
      payload: { ...data, qty },
    });
    toast.success("Added to the Cart")
    localStorage.setItem("cartItem", JSON.stringify(getState().cart.cart));
    
  }
  // if in stock, add to cart or update quantity
};