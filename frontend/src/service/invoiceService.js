// src/service/invoiceService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8082/api/invoices"; // Backend URL

export const getInvoices = async () => {
  try {
    return await axios.get(API_BASE_URL);
  } catch (error) {
    console.error("Error fetching invoices:", error);
    throw error;
  }
};

export const getInvoicesByClient = async (clientId) => {
  try {
    return await axios.get(`${API_BASE_URL}/client/${clientId}`);
  } catch (error) {
    console.error(`Error fetching invoices for client ${clientId}:`, error);
    throw error;
  }
};

export const getInvoicesByStatus = async (status) => {
  try {
    return await axios.get(`${API_BASE_URL}/status/${status}`);
  } catch (error) {
    console.error(`Error fetching invoices with status ${status}:`, error);
    throw error;
  }
};

export const getInvoiceById = async (id) => {
  try {
    return await axios.get(`${API_BASE_URL}/${id}`);
  } catch (error) {
    console.error(`Error fetching invoice ${id}:`, error);
    throw error;
  }
};

export const addInvoice = async (invoice) => {
  try {
    return await axios.post(API_BASE_URL, invoice);
  } catch (error) {
    console.error("Error adding invoice:", error);
    throw error;
  }
};

export const updateInvoice = async (id, invoice) => {
  try {
    return await axios.put(`${API_BASE_URL}/${id}`, invoice);
  } catch (error) {
    console.error(`Error updating invoice ${id}:`, error);
    throw error;
  }
};

export const deleteInvoice = async (id) => {
  try {
    return await axios.delete(`${API_BASE_URL}/${id}`);
  } catch (error) {
    console.error(`Error deleting invoice ${id}:`, error);
    throw error;
  }
};
