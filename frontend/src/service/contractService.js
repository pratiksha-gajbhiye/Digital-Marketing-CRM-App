// contractService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8082/api/contracts";
const CLIENT_API_BASE_URL = "http://localhost:8082/api/clients";

class ContractService {
  // Create new contract
  createContract(contract) {
    return axios.post(API_BASE_URL, contract);
  }

  // Get contract by ID
  getContractById(id) {
    return axios.get(`${API_BASE_URL}/${id}`);
  }

  // Get all contracts
  getAllContracts() {
    return axios.get(API_BASE_URL);
  }

  // Get contracts by client ID
  getContractsByClient(clientId) {
    return axios.get(`${API_BASE_URL}/client/${clientId}`);
  }

  // Update contract
  updateContract(id, contract) {
    return axios.put(`${API_BASE_URL}/${id}`, contract);
  }

  // Delete contract
  deleteContract(id) {
    return axios.delete(`${API_BASE_URL}/${id}`);
  }

  // **CLIENT RELATED METHODS - ADDED**

  // Get all clients
  getAllClients() {
    return axios.get(`${CLIENT_API_BASE_URL}/all`);
  }

  // Get client by ID
  getClientById(id) {
    return axios.get(`${CLIENT_API_BASE_URL}/${id}`);
  }

  // Create new client
  createClient(client) {
    return axios.post(CLIENT_API_BASE_URL, client);
  }

  // Update client
  updateClient(id, client) {
    return axios.put(`${CLIENT_API_BASE_URL}/${id}`, client);
  }

  // Delete client
  deleteClient(id) {
    return axios.delete(`${CLIENT_API_BASE_URL}/${id}`);
  }

  // Search clients
  searchClients(query) {
    return axios.get(`${CLIENT_API_BASE_URL}/search?query=${query}`);
  }
}

export default new ContractService();
