export const setActiveCategory = (category) => ({
  type: "SET_ACTIVE_CATEGORY",
  payload: category,
});

export const fetchCategories = () => async (dispatch) => {
  try {
    const categories = [
      {id: 1, label: "Rice", value: "RICE" },
      {id: 2,  label: "Meat", value: "MEAT" },
      {id: 3,  label: "Vegetables", value: "VEG" },
    ];

    dispatch({
      type: "FETCH_CATEGORIES_SUCCESS",
      payload: categories,
    });
  } catch (error) {
    console.error(error);
  }
};
