const initialState = {
  products: [],
  isLoading: false,
  errorMessage: null,
};

export const productReducer = (state = initialState, action) => {
  switch (action.type) {

    case "FETCH_PRODUCTS_REQUEST":
      return {
        ...state,
        isLoading: true,
        errorMessage: null,
      };

    case "FETCH_PRODUCTS_SUCCESS":
      return {
        ...state,
        isLoading: false,
        products: action.payload,
      };

    case "FETCH_PRODUCTS_FAILURE":
      return {
        ...state,
        isLoading: false,
        errorMessage: action.payload,
      };

    default:
      return state;
  }
};
