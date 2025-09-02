import { configureStore } from "@reduxjs/toolkit";
import mealReducer from "../features/meal/meal-slice";

export const store = configureStore({
  reducer: {
    meals: mealReducer,
  },
});
