const initialState = {
  cart: [],
  totalPrice: 0,
  cartId: null,
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {

    case "ADD_TO_CART": {
      const item = action.payload;

      const exist = state.cart.find(
        (i) => i.productId === item.productId
      );

      if (exist) {
        return state;
      }

      return {
        ...state,
        cart: [...state.cart, { ...item, quantity: 1 }],
      };
    }

    case "INCREASE_QTY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.productId === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };

    case "DECREASE_QTY":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.productId === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.productId !== action.payload
        ),
      };

    // ✅ CLEAR ALL CART AFTER PAYMENT
    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
        totalPrice: 0,
        cartId: null,
      };

    default:
      return state;
  }
};
