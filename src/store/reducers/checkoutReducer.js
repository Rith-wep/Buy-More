import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addressBook: [],
  selectedAddressId: null,
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    addAddress: (state, action) => {
      state.addressBook.push(action.payload);

      if (!state.selectedAddressId) {
        state.selectedAddressId = action.payload.id;
      }
    },
    deleteAddress: (state, action) => {
      const addressId = action.payload;
      state.addressBook = state.addressBook.filter(
        (address) => address.id !== addressId
      );

      if (state.selectedAddressId === addressId) {
        state.selectedAddressId = state.addressBook[0]?.id ?? null;
      }
    },
    selectAddress: (state, action) => {
      state.selectedAddressId = action.payload;
    },
    clearCheckout: (state) => {
      state.addressBook = [];
      state.selectedAddressId = null;
    },
  },
});

export const { addAddress, deleteAddress, selectAddress, clearCheckout } =
  checkoutSlice.actions;

export default checkoutSlice.reducer;
