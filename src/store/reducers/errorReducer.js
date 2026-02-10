const initialState = {
  isLoading: false,
  errorMessage: null,
};

const errorReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_PRODUCTS_REQUEST":
    case "FETCH_CATEGORIES_REQUEST":
      return {
        ...state,
        isLoading: true,
        errorMessage: null,
      };

    case "FETCH_PRODUCTS_SUCCESS":
    case "FETCH_CATEGORIES_SUCCESS":
      return {
        ...state,
        isLoading: false,
        errorMessage: null,
      };

    case "FETCH_PRODUCTS_FAILURE":
    case "FETCH_CATEGORIES_FAILURE":
      return {
        ...state,
        isLoading: false,
        errorMessage: action.payload,
      };

    default:
      return state;
  }
};

export default errorReducer;
