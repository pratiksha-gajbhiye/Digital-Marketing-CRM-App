// commentService.js
import axios from "axios";

const API_URL = "http://localhost:8082/api/comments"; // adjust if needed

// Add new comment
export const addComment = (comment) => {
  return axios.post(API_URL, comment);
};

// Get comments by taskId
export const getCommentsByTaskId = (taskId) => {
  return axios.get(`${API_URL}/${taskId}`);
};

// (Optional) If you want soft delete, you can extend backend first
export const deleteComment = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};
