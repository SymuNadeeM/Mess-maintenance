// mealSlice.js
import { createSlice } from '@reduxjs/toolkit';
import { format } from 'date-fns';

const initialState = {};

const mealSlice = createSlice({
  name: 'meals',
  initialState,
  reducers: {
    toggleMeal(state, action) {
      const { date, mealType, mealId } = action.payload;
      const dateKey = date instanceof Date ? format(date, "yyyy-MM-dd") : date;

      if (!state[dateKey]) {
        state[dateKey] = { breakfast: [], lunch: [], dinner: [] };
      }

      const index = state[dateKey][mealType].indexOf(mealId);
      if (index > -1) {
        state[dateKey][mealType].splice(index, 1);
      } else {
        state[dateKey][mealType].push(mealId);
      }
    },
    resetMeals(state, action) {
      const { date } = action.payload;
      if (date) {
        state[date] = { breakfast: [], lunch: [], dinner: [] };
      } else {
        Object.keys(state).forEach(date => {
          state[date] = { breakfast: [], lunch: [], dinner: [] };
        });
      }
    }
  },
});

export const { toggleMeal, resetMeals } = mealSlice.actions;
export default mealSlice.reducer;
