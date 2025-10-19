// src/services/leadService.js
import axios from "axios";

const API_URL = "http://localhost:8082/api/leads"; // adjust port if needed

export const getAllLeads = () => axios.get(API_URL);

export const getLeadById = (id) => axios.get(`${API_URL}/${id}`);

export const createLead = (lead) => axios.post(API_URL, lead);

export const updateLead = (id, lead) => axios.put(`${API_URL}/${id}`, lead);

// soft delete = mark deleted true
export const softDeleteLead = (id) => axios.delete(`${API_URL}/${id}`);
