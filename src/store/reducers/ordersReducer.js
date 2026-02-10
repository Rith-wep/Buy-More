const initialState = {
  orders: [],
  loading: false,
  error: null,
  page: 0,
  pageSize: 5,
  total: 0,
};

export const ordersReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_ORDERS_SUCCESS":
      return {
        ...state,
        orders: action.payload.orders,
        total: action.payload.total,
        loading: false,
      };

    case "SET_ORDER_PAGE":
      return {
        ...state,
        page: action.payload,
      };

    case "SET_ORDER_PAGE_SIZE":
      return {
        ...state,
        pageSize: action.payload,
      };

    default:
      return state;
  }
};
