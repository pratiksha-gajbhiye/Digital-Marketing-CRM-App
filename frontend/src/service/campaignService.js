import axios from "axios";

const API_URL = "http://localhost:8082/api/campaigns"; // your backend port

export const getAllCampaigns = () => axios.get(API_URL);
export const getCampaignById = (id) => axios.get(`${API_URL}/${id}`);
export const createCampaign = (data) => axios.post(API_URL, data);
export const updateCampaign = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const softDeleteCampaign = (id) => axios.put(`${API_URL}/${id}/soft-delete`);
