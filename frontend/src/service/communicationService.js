import axios from "axios";

// your communications base URL
const API_BASE_URL = "http://localhost:8082/api/communications";

// but profile pics typically belong to "users" resource, so define base:
const USER_API_BASE_URL = "http://localhost:8082/api/users";

const communicationService = {
  sendMessage: async (messageDto) => {
    const res = await axios.post(`${API_BASE_URL}/message`, messageDto);
    return res.data;
  },

  getChatHistory: async (user1, user2) => {
    const res = await axios.get(`${API_BASE_URL}/history/${user1}/${user2}`);
    return res.data;
  },

  uploadFile: async (file, sender, receiver) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("sender", sender);
    formData.append("receiver", receiver);
    const res = await axios.post(`${API_BASE_URL}/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  getOnlineUsers: async () => {
    const res = await axios.get(`${API_BASE_URL}/online`);
    return res.data;
  },

  getAllClients: async () => {
    const res = await axios.get(`${API_BASE_URL}/clients`);
    return res.data;
  },

  /**
   * Upload profile picture for a user
   * @param {string|number} userId - logged in user id
   * @param {File} file - selected image file
   * @returns updated user object from backend
   */
  uploadProfilePic: async (userId, file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post(`${USER_API_BASE_URL}/${userId}/profile-pic`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },
};

export default communicationService;
