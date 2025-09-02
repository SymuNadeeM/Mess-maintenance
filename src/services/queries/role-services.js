import requests from "../api/http-service";

// Get all roles
const getAllRoles = async () => {
  const response = await requests.get("/roles");
  return response;
};

// Create a new role
const createRole = async (roleData) => {
  const response = await requests.post("/roles", roleData);
  return response;
};

// Get a single role by ID
const getRoleById = async (roleId) => {
  const response = await requests.get(`/roles/${roleId}`);
  return response;
};

// Update a role
const updateRole = async (roleId, roleData) => {
  const response = await requests.put(`/roles/${roleId}`, roleData);
  return response;
};

// Delete a role
const deleteRole = async (roleId) => {
  const response = await requests.delete(`/roles/${roleId}`);
  return response;
};

export { createRole, deleteRole, getAllRoles, getRoleById, updateRole };
