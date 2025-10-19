// src/service/performanceService.js
import axios from "axios";

const API_URL = "http://localhost:8082/api/performances";

export const getPerformances = () => axios.get(API_URL);

export const getPerformanceById = (id) => axios.get(`${API_URL}/${id}`);

export const getByCategory = (category) => axios.get(`${API_URL}/category/${category}`);

export const createPerformance = (payload) => axios.post(API_URL, payload);

export const updatePerformance = (id, payload) => axios.put(`${API_URL}/${id}`, payload);

export const deletePerformance = (id) => axios.delete(`${API_URL}/${id}`);
