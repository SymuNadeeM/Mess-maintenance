import requests from "../api/http-service";

// Get all messes
const getAllMesses = async () => {
  const response = await requests.get("/mess");
  return response;
};

// Create a new mess
const createMess = async (messData) => {
  const response = await requests.post("/mess", messData);
  return response;
};

// Get a single mess by ID
const getMessById = async (messId) => {
  const response = await requests.get(`/mess/${messId}`);
  return response;
};

// Update a mess
const updateMess = async (messId, messData) => {
  const response = await requests.put(`/mess/${messId}`, messData);
  return response;
};

// Delete a mess
const deleteMess = async (messId) => {
  const response = await requests.delete(`/mess/${messId}`);
  return response;
};

// Invite a member to a mess
const inviteMessMember = async (inviteData) => {
  const response = await requests.post("/mess/invite-member", inviteData);
  return response;
};

// Accept mess invitation
const acceptMessInvitation = async () => {
  const response = await requests.get("/mess/accept-invite-member");
  return response;
};

// Search for members
const searchMessMembers = async (searchQuery) => {
  const response = await requests.get("/mess/search-member", {
    params: searchQuery,
  });
  return response;
};

// Bulk invite members to a mess
const bulkInviteMessMembers = async (inviteData) => {
  const response = await requests.post("/mess/invites", inviteData);
  return response;
};

// Process invitation acceptance
const processInvitationAcceptance = async () => {
  const response = await requests.get("/mess/accept-invite");
  return response;
};

export {
  acceptMessInvitation,
  bulkInviteMessMembers,
  createMess,
  deleteMess,
  getAllMesses,
  getMessById,
  inviteMessMember,
  processInvitationAcceptance,
  searchMessMembers,
  updateMess,
};
