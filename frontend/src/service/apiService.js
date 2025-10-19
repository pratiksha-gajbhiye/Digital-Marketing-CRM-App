import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8082/api", // spring boot backend base
});

// -------- Projects --------
export const getProjects = () => API.get("/projects");
export const createProject = (project) => API.post("/projects", project);
export const updateProject = (id, project) => API.put(`/projects/${id}`, project);
export const deleteProject = (id) => API.delete(`/projects/${id}`);
export const getProjectById = (id) => API.get(`/projects/${id}`);

// -------- Milestones --------
export const getMilestonesByProject = (projectId) => API.get(`/milestones/project/${projectId}`);
export const createMilestone = (projectId, milestone) =>
  API.post(`/milestones/project/${projectId}`, milestone);
export const updateMilestone = (id, milestone) => API.put(`/milestones/${id}`, milestone);
export const deleteMilestone = (id) => API.delete(`/milestones/${id}`);

// -------- Project Files --------
export const uploadProjectFile = (projectId, file) => {
  const formData = new FormData();
  formData.append("file", file);
  return API.post(`/projects/${projectId}/files`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// -------- Employees --------
export const getEmployees = () => API.get("/employees");
export const createEmployee = (employee) => API.post("/employees", employee);
export const updateEmployee = (id, employee) => API.put(`/employees/${id}`, employee);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);
export const getEmployeeById = (id) => API.get(`/employees/${id}`);

// Assign employee to project
export const assignEmployeeToProject = (empId, projectId) =>
  API.post(`/employees/${empId}/assign/${projectId}`);

// Attendance update
export const updateEmployeeAttendance = (id, days) =>
  API.post(`/employees/${id}/attendance?days=${days}`);

// Performance update
export const updateEmployeePerformance = (id, tasksCompleted) =>
  API.post(`/employees/${id}/performance?tasksCompleted=${tasksCompleted}`);
