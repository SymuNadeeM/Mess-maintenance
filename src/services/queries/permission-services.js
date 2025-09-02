import requests from "../api/http-service";

// Get all permissions
const getAllPermissions = async () => {
  const response = await requests.get("/permissions");
  return response;
};

// Create a new permission
const createPermission = async (permissionData) => {
  const response = await requests.post("/permissions", permissionData);
  return response;
};

// Get a single permission by ID
const getPermissionById = async (permissionId) => {
  const response = await requests.get(`/permissions/${permissionId}`);
  return response;
};

// Update a permission
const updatePermission = async (permissionId, permissionData) => {
  const response = await requests.put(
    `/permissions/${permissionId}`,
    permissionData,
  );
  return response;
};

// Delete a permission
const deletePermission = async (permissionId) => {
  const response = await requests.delete(`/permissions/${permissionId}`);
  return response;
};

export {
  createPermission,
  deletePermission,
  getAllPermissions,
  getPermissionById,
  updatePermission,
};
