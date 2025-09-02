import requests from "../api/http-service";

// Get receives by user ID
const getReceivesByUser = async (userId) => {
  const response = await requests.get(`/receives/by-user/${userId}`);
  return response;
};

// Get receives by mess ID
const getReceivesByMess = async (messId) => {
  const response = await requests.get(`/receives/by-mess/${messId}`);
  return response;
};

// Get all receives
const getAllReceives = async () => {
  const response = await requests.get("/receives");
  return response;
};

// Create a new receive
const createReceive = async (userId, receiveData) => {
  const response = await requests.post(`/receives/${userId}`, receiveData);
  return response;
};

// Get a single receive by ID
const getReceiveById = async (receiveId) => {
  const response = await requests.get(`/receives/${receiveId}`);
  return response;
};

// Update a receive
const updateReceive = async (receiveId, receiveData) => {
  const response = await requests.put(`/receives/${receiveId}`, receiveData);
  return response;
};

// Delete a receive
const deleteReceive = async (receiveId) => {
  const response = await requests.delete(`/receives/${receiveId}`);
  return response;
};

export {
  createReceive,
  deleteReceive,
  getAllReceives,
  getReceiveById,
  getReceivesByMess,
  getReceivesByUser,
  updateReceive,
};
