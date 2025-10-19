import axios from "axios";

// =======================
// Base URLs
// =======================
const CLIENT_API = "http://localhost:8082/api/clients";
const CATEGORY_API = "http://localhost:8082/api/business-categories";
const INVOICE_API = "http://localhost:8082/api/invoices";

// =======================
// CLIENT SERVICES
// =======================
export const getClients = () => axios.get(CLIENT_API);
export const getClientById = (id) => axios.get(`${CLIENT_API}/${id}`);
export const addClient = (clientData) => axios.post(CLIENT_API, clientData);
export const updateClient = (id, clientData) => axios.put(`${CLIENT_API}/${id}`, clientData);
export const deleteClient = (id) => axios.delete(`${CLIENT_API}/${id}`);
export const getAllClients = () => axios.get(`${CLIENT_API}/clients/all`);
export const updateClientStatus = (id, online) =>
  axios.put(`${CLIENT_API}/${id}/status?online=${online}`);

// =======================
// CATEGORY SERVICES
// =======================
export const getCategories = () => axios.get(CATEGORY_API);
export const addCategory = (category) => axios.post(CATEGORY_API, category);
export const updateCategory = (id, category) => axios.put(`${CATEGORY_API}/${id}`, category);
export const deleteCategory = (id) => axios.delete(`${CATEGORY_API}/${id}`);

// =======================
// INVOICE SERVICES
// =======================
export const getInvoices = () => axios.get(INVOICE_API);
export const getInvoiceById = (id) => axios.get(`${INVOICE_API}/${id}`);
export const addInvoice = (invoice) => axios.post(INVOICE_API, invoice);
export const updateInvoice = (id, invoice) => axios.put(`${INVOICE_API}/${id}`, invoice);
export const deleteInvoice = (id) => axios.delete(`${INVOICE_API}/${id}`);
