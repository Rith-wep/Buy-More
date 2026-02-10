const initialState = {
  categories: [{ label: "All Products", value: "ALL" }],
  activeCategory: "ALL",
};

const categoryReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_CATEGORIES_SUCCESS":
      return {
        ...state,
        categories: [
          { label: "All Products", value: "ALL" },
          ...action.payload,
        ],
      };

    case "SET_ACTIVE_CATEGORY":
      return {
        ...state,
        activeCategory: action.payload,
      };

    default:
      return state;
  }
};

export default categoryReducer;
