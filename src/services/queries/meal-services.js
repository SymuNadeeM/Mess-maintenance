import requests from "../api/http-service";

// Get all meals
const getAllMeals = async () => {
  const response = await requests.get("/meal");
  return response;
};

// Create a new meal
const createMeal = async (mealData) => {
  const response = await requests.post("/meal", mealData);
  return response;
};

// Get a single meal by ID
const getMealById = async (mealId) => {
  const response = await requests.get(`/meal/${mealId}`);
  return response;
};

// Update a meal
const updateMeal = async (mealId, mealData) => {
  const response = await requests.put(`/meal/${mealId}`, mealData);
  return response;
};

// Delete a meal
const deleteMeal = async (mealId) => {
  const response = await requests.delete(`/meal/${mealId}`);
  return response;
};

export { createMeal, deleteMeal, getAllMeals, getMealById, updateMeal };
