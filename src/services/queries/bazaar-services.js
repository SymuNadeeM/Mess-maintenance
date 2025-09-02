import requests from "../api/http-service";

// Get all bazaar lists
const getAllBazaarLists = async () => {
  const response = await requests.get("/bazaar");
  return response;
};

// Create a new bazaar list
const createBazaarList = async (bazaarData) => {
  const response = await requests.post("/bazaar", bazaarData);
  return response;
};

// Get a single bazaar list by ID
const getBazaarListById = async (bazaarId) => {
  const response = await requests.get(`/bazaar/${bazaarId}`);
  return response;
};

// Update a bazaar list
const updateBazaarList = async (bazaarId, bazaarData) => {
  const response = await requests.put(`/bazaar/${bazaarId}`, bazaarData);
  return response;
};

// Delete a bazaar list
const deleteBazaarList = async (bazaarId) => {
  const response = await requests.delete(`/bazaar/${bazaarId}`);
  return response;
};

// Mark a bazaar list as complete
const markBazaarListComplete = async (bazaarId) => {
  const response = await requests.put(`/bazaar/${bazaarId}/complete`);
  return response;
};

// Submit a bazaar list
const submitBazaarList = async (bazaarId) => {
  const response = await requests.put(`/bazaar/${bazaarId}/submit`);
  return response;
};

export {
  createBazaarList,
  deleteBazaarList,
  getAllBazaarLists,
  getBazaarListById,
  markBazaarListComplete,
  submitBazaarList,
  updateBazaarList,
};
