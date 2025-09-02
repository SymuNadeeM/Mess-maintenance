import requests from "../api/http-service";

// Create mess preferences
const createMessPreferences = async (preferencesData) => {
  const response = await requests.post("/mess_preferences", preferencesData);
  return response;
};

// Get mess preferences by ID
const getMessPreferencesById = async (preferencesId) => {
  const response = await requests.get(`/mess_preferences/${preferencesId}`);
  return response;
};

// Update mess preferences
const updateMessPreferences = async (preferencesId, preferencesData) => {
  const response = await requests.put(
    `/mess_preferences/${preferencesId}`,
    preferencesData,
  );
  return response;
};

// Delete mess preferences
const deleteMessPreferences = async (preferencesId) => {
  const response = await requests.delete(`/mess_preferences/${preferencesId}`);
  return response;
};

export {
  createMessPreferences,
  deleteMessPreferences,
  getMessPreferencesById,
  updateMessPreferences,
};
