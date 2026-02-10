

export const fetchOrdersStart = () => ({
  type: "FETCH_ORDERS_START",
});

export const fetchOrdersSuccess = (orders) => ({
  type: "FETCH_ORDERS_SUCCESS",
  payload: {
    orders,
    total: orders.length,
  },
});

export const setOrderPage = (page) => ({
  type: "SET_ORDER_PAGE",
  payload: page,
});

export const setOrderPageSize = (size) => ({
  type: "SET_ORDER_PAGE_SIZE",
  payload: size,
});
