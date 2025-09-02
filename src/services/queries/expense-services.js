import requests from "../api/http-service";

// Add document to expense
const addDocumentToExpense = async (expenseId, documentData) => {
  const response = await requests.post(
    `/expenses/${expenseId}/documents`,
    documentData,
  );
  return response;
};

// Remove document from expense
const removeDocumentFromExpense = async (expenseId, documentId) => {
  const response = await requests.delete(
    `/expenses/${expenseId}/documents/${documentId}`,
  );
  return response;
};

// Get all expenses
const getAllExpenses = async () => {
  const response = await requests.get("/expenses");
  return response;
};

// Create a new expense
const createExpense = async (expenseData) => {
  const response = await requests.post("/expenses", expenseData);
  return response;
};

// Get a single expense by ID
const getExpenseById = async (expenseId) => {
  const response = await requests.get(`/expenses/${expenseId}`);
  return response;
};

// Update an expense
const updateExpense = async (expenseId, expenseData) => {
  const response = await requests.put(`/expenses/${expenseId}`, expenseData);
  return response;
};

// Delete an expense
const deleteExpense = async (expenseId) => {
  const response = await requests.put(`/expenses/${expenseId}/delete`);
  return response;
};

export {
  addDocumentToExpense,
  createExpense,
  deleteExpense,
  getAllExpenses,
  getExpenseById,
  removeDocumentFromExpense,
  updateExpense,
};
