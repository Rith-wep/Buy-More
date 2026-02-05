import products from "../../data/products";

export const fetchProducts = () => async (dispatch) => {
  try {
    dispatch({ type: "FETCH_PRODUCTS_REQUEST" });


    dispatch({
      type: "FETCH_PRODUCTS_SUCCESS",
      payload: products,
    });

  } catch (error) {
    dispatch({
      type: "FETCH_PRODUCTS_FAILURE",
      payload: "Failed to load products",
    });
  }
};
