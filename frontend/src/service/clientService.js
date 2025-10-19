// service/clientService.js
import axios from "axios";

const API_URL = "http://localhost:8082/api/clients";

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: "http://localhost:8082/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log("Making API request:", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("API Error:", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      method: error.config?.method,
      data: error.response?.data,
    });
    return Promise.reject(error);
  }
);

// Utility function to clean data
const cleanClientData = (data) => {
  const cleaned = { ...data };

  // Convert empty strings to null for enum fields
  const enumFields = ["companySize", "contractType", "status", "currency"];
  enumFields.forEach((field) => {
    if (cleaned[field] === "") {
      cleaned[field] = null;
    }
  });

  // Convert all empty strings to null
  Object.keys(cleaned).forEach((key) => {
    if (cleaned[key] === "") {
      cleaned[key] = null;
    }
  });

  return cleaned;
};

// Get all clients
export const getClients = () => apiClient.get("/clients");

// Get client by ID
export const getClientById = (id) => apiClient.get(`/clients/${id}`);

// Add client
export const addClient = (clientData) => {
  const cleanedData = cleanClientData(clientData);
  console.log("Adding client with data:", cleanedData);
  return apiClient.post("/clients", cleanedData);
};

// Update client
export const updateClient = (id, clientData) => {
  const cleanedData = cleanClientData(clientData);
  console.log("Updating client:", id, "with data:", cleanedData);
  return apiClient.put(`/clients/${id}`, cleanedData);
};

// Delete client
export const deleteClient = (id) => apiClient.delete(`/clients/${id}`);

export const getAllClients = () => apiClient.get("/clients/all");

// Update only status (online/offline)
export const updateClientStatus = (id, online) =>
  apiClient.put(`/clients/${id}/status?online=${online}`);
