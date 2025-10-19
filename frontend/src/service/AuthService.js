import axios from "axios";

const API_URL = "http://localhost:8082/api/auth";

class AuthService {
  signup(userData) {
    return axios.post(`${API_URL}/register`, userData).then((res) => res.data); // 👈 only return backend response body
  }

  login(userData) {
    return axios.post(`${API_URL}/login`, userData).then((res) => res.data); // 👈 only return backend response body
  }
}

export default new AuthService();
