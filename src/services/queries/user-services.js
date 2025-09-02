import requests from "../api/http-service";

// Get all users
const getAllUsers = async () => {
  const response = await requests.get("/users");
  return response;
};

// Get a single user by ID
const getUserById = async (userId) => {
  const response = await requests.get(`/users/${userId}`);
  return response;
};

// Update a user
const updateUser = async (userId, userData) => {
  const response = await requests.put(`/users/${userId}`, userData);
  return response;
};

// Delete a user
const deleteUser = async (userId) => {
  const response = await requests.delete(`/users/${userId}`);
  return response;
};

// Get users by mess
const getUsersByMess = async (messId) => {
  const response = await requests.get(`/users/by-mess/${messId}`);
  return response;
};

export { deleteUser, getAllUsers, getUserById, getUsersByMess, updateUser };
