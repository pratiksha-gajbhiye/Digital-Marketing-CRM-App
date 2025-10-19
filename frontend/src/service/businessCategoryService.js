import axios from "axios";

const API_URL = "http://localhost:8082/api/business-categories"; // ✅ apne backend ka base URL dalna

export const getCategories = () => axios.get(API_URL);

export const addCategory = (category) => axios.post(API_URL, category);

export const updateCategory = (id, category) => axios.put(`${API_URL}/${id}`, category);

export const deleteCategory = (id) => axios.delete(`${API_URL}/${id}`);
