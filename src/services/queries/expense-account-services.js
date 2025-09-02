import requests from "../api/http-service";

// Get all expense accounts
const getAllExpenseAccounts = async () => {
  const response = await requests.get("/expense-accounts");
  return response;
};

// Create a new expense account
const createExpenseAccount = async (accountData) => {
  const response = await requests.post("/expense-accounts", accountData);
  return response;
};

// Get a single expense account by ID
const getExpenseAccountById = async (accountId) => {
  const response = await requests.get(`/expense-accounts/${accountId}`);
  return response;
};

// Update an expense account
const updateExpenseAccount = async (accountId, accountData) => {
  const response = await requests.put(
    `/expense-accounts/${accountId}`,
    accountData,
  );
  return response;
};

// Delete an expense account
const deleteExpenseAccount = async (accountId) => {
  const response = await requests.delete(`/expense-accounts/${accountId}`);
  return response;
};

// Get expense accounts by type
const getExpenseAccountsByType = async (type) => {
  const response = await requests.get(`/expense-accounts/by-type/${type}`);
  return response;
};

// Get sub-accounts by parent ID
const getSubAccountsByParent = async (parentId) => {
  const response = await requests.get(
    `/expense-accounts/sub-accounts/${parentId}`,
  );
  return response;
};

export {
  createExpenseAccount,
  deleteExpenseAccount,
  getAllExpenseAccounts,
  getExpenseAccountById,
  getExpenseAccountsByType,
  getSubAccountsByParent,
  updateExpenseAccount,
};
