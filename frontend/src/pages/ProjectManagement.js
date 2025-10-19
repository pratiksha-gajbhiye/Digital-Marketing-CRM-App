import React, { useEffect, useState } from "react";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getMilestonesByProject,
  createMilestone,
  updateMilestone,
  deleteMilestone,
} from "../service/apiService"; // ✅ ensure correct path

const ProjectManagementPage = () => {
  const [activeTab, setActiveTab] = useState("projects");

  // ---------- Projects ----------
  const [projects, setProjects] = useState([]);
  const [projectForm, setProjectForm] = useState({
    id: "",
    projectName: "",
    clientName: "",
    description: "",
    deadline: "",
  });
  const [showProjectForm, setShowProjectForm] = useState(false);

  // ---------- Employees ----------
  const [employees, setEmployees] = useState([]);
  const [employeeForm, setEmployeeForm] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    designation: "",
    salary: "",
    joiningDate: "",
  });
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);

  // ---------- Milestones ----------
  const [milestones, setMilestones] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [milestoneForm, setMilestoneForm] = useState({
    id: "",
    title: "",
    description: "",
    deadline: "",
  });
  const [showMilestoneForm, setShowMilestoneForm] = useState(false);

  // ---------- Load Data ----------
  useEffect(() => {
    loadProjects();
    loadEmployees();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data);
    } catch (err) {
      console.error("Error loading projects:", err);
    }
  };

  const loadEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.error("Error loading employees:", err);
    }
  };

  const loadMilestones = async (projectId) => {
    try {
      const res = await getMilestonesByProject(projectId);
      setMilestones(res.data);
      setSelectedProjectId(projectId);
      setActiveTab("milestones"); // ✅ switch tab automatically
    } catch (err) {
      console.error("Error loading milestones:", err);
    }
  };

  // ---------- Project Handlers ----------
  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    try {
      if (projectForm.id) {
        await updateProject(projectForm.id, projectForm);
      } else {
        await createProject(projectForm);
      }
      setShowProjectForm(false);
      setProjectForm({ id: "", projectName: "", clientName: "", description: "", deadline: "" });
      loadProjects();
    } catch (err) {
      console.error("Error saving project:", err);
    }
  };

  const handleEditProject = (proj) => {
    setProjectForm(proj);
    setShowProjectForm(true);
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteProject(id);
      loadProjects();
    } catch (err) {
      console.error("Error deleting project:", err);
    }
  };

  // ---------- Employee Handlers ----------
  const handleEmployeeSubmit = async (e) => {
    e.preventDefault();
    try {
      if (employeeForm.id) {
        await updateEmployee(employeeForm.id, employeeForm);
      } else {
        await createEmployee(employeeForm);
      }
      setShowEmployeeForm(false);
      setEmployeeForm({
        id: "",
        name: "",
        email: "",
        phone: "",
        designation: "",
        salary: "",
        joiningDate: "",
      });
      loadEmployees();
    } catch (err) {
      console.error("Error saving employee:", err);
    }
  };

  const handleEditEmployee = (emp) => {
    setEmployeeForm(emp);
    setShowEmployeeForm(true);
  };

  const handleDeleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await deleteEmployee(id);
      loadEmployees();
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };

  // ---------- Milestone Handlers ----------
  const handleMilestoneSubmit = async (e) => {
    e.preventDefault();
    try {
      if (milestoneForm.id) {
        await updateMilestone(milestoneForm.id, milestoneForm);
      } else {
        await createMilestone(selectedProjectId, milestoneForm);
      }
      setShowMilestoneForm(false);
      setMilestoneForm({ id: "", title: "", description: "", deadline: "" });
      loadMilestones(selectedProjectId);
    } catch (err) {
      console.error("Error saving milestone:", err);
    }
  };

  const handleEditMilestone = (ms) => {
    setMilestoneForm(ms);
    setShowMilestoneForm(true);
  };

  const handleDeleteMilestone = async (id) => {
    if (!window.confirm("Are you sure you want to delete this milestone?")) return;
    try {
      await deleteMilestone(id);
      loadMilestones(selectedProjectId);
    } catch (err) {
      console.error("Error deleting milestone:", err);
    }
  };

  // ---------- Render ----------
  return (
    <div style={styles.container}>
      <div style={styles.dashboard}>
        <div style={styles.headerBox}>
          <h2 style={styles.pageHeader}>Project Management Dashboard</h2>
          <div>
            <button style={styles.tabBtn} onClick={() => setActiveTab("projects")}>
              Projects
            </button>
            <button style={styles.tabBtn} onClick={() => setActiveTab("employees")}>
              Employees
            </button>
            <button
              style={styles.tabBtn}
              onClick={() => {
                if (selectedProjectId) setActiveTab("milestones");
                else alert("Please select a project first!");
              }}
            >
              Milestones
            </button>
          </div>
        </div>

        {/* ---------- Projects Tab ---------- */}
        {activeTab === "projects" && (
          <>
            <button style={styles.addButton} onClick={() => setShowProjectForm(true)}>
              + Add Project
            </button>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Project Name</th>
                  <th style={styles.th}>Client</th>
                  <th style={styles.th}>Deadline</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id}>
                    <td style={styles.td}>{p.id}</td>
                    <td style={styles.td}>{p.projectName}</td>
                    <td style={styles.td}>{p.clientName}</td>
                    <td style={styles.td}>{p.deadline}</td>
                    <td style={styles.td}>
                      <button style={styles.editBtn} onClick={() => handleEditProject(p)}>
                        Edit
                      </button>
                      <button style={styles.deleteBtn} onClick={() => handleDeleteProject(p.id)}>
                        Delete
                      </button>
                      <button style={styles.viewBtn} onClick={() => loadMilestones(p.id)}>
                        View Milestones
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* ---------- Employees Tab ---------- */}
        {activeTab === "employees" && (
          <>
            <button style={styles.addButton} onClick={() => setShowEmployeeForm(true)}>
              + Add Employee
            </button>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Designation</th>
                  <th style={styles.th}>Salary</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((e) => (
                  <tr key={e.id}>
                    <td style={styles.td}>{e.id}</td>
                    <td style={styles.td}>{e.name}</td>
                    <td style={styles.td}>{e.email}</td>
                    <td style={styles.td}>{e.designation}</td>
                    <td style={styles.td}>{e.salary}</td>
                    <td style={styles.td}>
                      <button style={styles.editBtn} onClick={() => handleEditEmployee(e)}>
                        Edit
                      </button>
                      <button style={styles.deleteBtn} onClick={() => handleDeleteEmployee(e.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* ---------- Milestones Tab ---------- */}
        {activeTab === "milestones" && (
          <>
            {selectedProjectId ? (
              <>
                <button style={styles.addButton} onClick={() => setShowMilestoneForm(true)}>
                  + Add Milestone
                </button>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>ID</th>
                      <th style={styles.th}>Title</th>
                      <th style={styles.th}>Deadline</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {milestones.map((m) => (
                      <tr key={m.id}>
                        <td style={styles.td}>{m.id}</td>
                        <td style={styles.td}>{m.title}</td>
                        <td style={styles.td}>{m.deadline}</td>
                        <td style={styles.td}>
                          <button style={styles.editBtn} onClick={() => handleEditMilestone(m)}>
                            Edit
                          </button>
                          <button
                            style={styles.deleteBtn}
                            onClick={() => handleDeleteMilestone(m.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            ) : (
              <p style={{ color: "gray" }}>
                👉 Select a Project first (from Projects tab) to view milestones
              </p>
            )}
          </>
        )}

        {/* ---------- Forms Overlay ---------- */}
        {(showProjectForm || showEmployeeForm || showMilestoneForm) && (
          <div style={styles.formOverlay}>
            {/* Project Form */}
            {showProjectForm && (
              <form style={styles.form} onSubmit={handleProjectSubmit}>
                <h3 style={styles.formHeader}>{projectForm.id ? "Edit Project" : "Add Project"}</h3>
                <input
                  style={styles.input}
                  placeholder="Project Name"
                  value={projectForm.projectName}
                  onChange={(e) => setProjectForm({ ...projectForm, projectName: e.target.value })}
                />
                <input
                  style={styles.input}
                  placeholder="Client Name"
                  value={projectForm.clientName}
                  onChange={(e) => setProjectForm({ ...projectForm, clientName: e.target.value })}
                />
                <textarea
                  style={styles.input}
                  placeholder="Description"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                ></textarea>
                <input
                  style={styles.input}
                  type="date"
                  value={projectForm.deadline}
                  onChange={(e) => setProjectForm({ ...projectForm, deadline: e.target.value })}
                />
                <div style={styles.formActions}>
                  <button
                    type="button"
                    style={styles.cancelBtn}
                    onClick={() => setShowProjectForm(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" style={styles.submitBtn}>
                    Save
                  </button>
                </div>
              </form>
            )}

            {/* Employee Form */}
            {showEmployeeForm && (
              <form style={styles.form} onSubmit={handleEmployeeSubmit}>
                <h3 style={styles.formHeader}>
                  {employeeForm.id ? "Edit Employee" : "Add Employee"}
                </h3>
                <input
                  style={styles.input}
                  placeholder="Name"
                  value={employeeForm.name}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, name: e.target.value })}
                />
                <input
                  style={styles.input}
                  placeholder="Email"
                  value={employeeForm.email}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, email: e.target.value })}
                />
                <input
                  style={styles.input}
                  placeholder="Phone"
                  value={employeeForm.phone}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, phone: e.target.value })}
                />
                <input
                  style={styles.input}
                  placeholder="Designation"
                  value={employeeForm.designation}
                  onChange={(e) =>
                    setEmployeeForm({ ...employeeForm, designation: e.target.value })
                  }
                />
                <input
                  style={styles.input}
                  placeholder="Salary"
                  type="number"
                  value={employeeForm.salary}
                  onChange={(e) => setEmployeeForm({ ...employeeForm, salary: e.target.value })}
                />
                <input
                  style={styles.input}
                  type="date"
                  value={employeeForm.joiningDate}
                  onChange={(e) =>
                    setEmployeeForm({ ...employeeForm, joiningDate: e.target.value })
                  }
                />
                <div style={styles.formActions}>
                  <button
                    type="button"
                    style={styles.cancelBtn}
                    onClick={() => setShowEmployeeForm(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" style={styles.submitBtn}>
                    Save
                  </button>
                </div>
              </form>
            )}

            {/* Milestone Form */}
            {showMilestoneForm && (
              <form style={styles.form} onSubmit={handleMilestoneSubmit}>
                <h3 style={styles.formHeader}>
                  {milestoneForm.id ? "Edit Milestone" : "Add Milestone"}
                </h3>
                <input
                  style={styles.input}
                  placeholder="Title"
                  value={milestoneForm.title}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, title: e.target.value })}
                />
                <textarea
                  style={styles.input}
                  placeholder="Description"
                  value={milestoneForm.description}
                  onChange={(e) =>
                    setMilestoneForm({ ...milestoneForm, description: e.target.value })
                  }
                ></textarea>
                <input
                  style={styles.input}
                  type="date"
                  value={milestoneForm.deadline}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, deadline: e.target.value })}
                />
                <div style={styles.formActions}>
                  <button
                    type="button"
                    style={styles.cancelBtn}
                    onClick={() => setShowMilestoneForm(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" style={styles.submitBtn}>
                    Save
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ---------- Styles ----------
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    minHeight: "100vh",
    backgroundColor: "#f4f6f8",
    padding: "20px",
  },
  dashboard: {
    width: "1000px", // rectangle width
    minHeight: "600px", // rectangle height
    backgroundColor: "#fff",
    borderRadius: "25px",
    padding: "25px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    overflowY: "auto",
  },
  headerBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  pageHeader: { color: "#1a73e8", fontWeight: "700", fontSize: "24px" },
  tabBtn: {
    margin: "0 5px",
    padding: "8px 16px",
    border: "none",
    background: "#e8f0fe",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
  addButton: {
    backgroundColor: "#1a73e8",
    color: "#fff",
    padding: "8px 18px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "12px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    marginBottom: "20px",
  },
  th: {
    backgroundColor: "#e8f0fe",
    color: "#1a73e8",
    padding: "10px 8px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "15px",
  },
  td: { padding: "8px", borderBottom: "1px solid #eee", fontSize: "14px" },
  editBtn: {
    marginRight: "6px",
    padding: "4px 8px",
    backgroundColor: "#34a853",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "4px 8px",
    backgroundColor: "#ea4335",

    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  viewBtn: {
    padding: "4px 8px",
    backgroundColor: "#fbbc05",
    color: "#000",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  formOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.35)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  form: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "10px",
    width: "420px",
    maxHeight: "80vh",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
  },
  formHeader: { marginBottom: "10px", color: "#1a73e8", fontSize: "20px", fontWeight: "600" },
  input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc", fontSize: "14px" },
  formActions: { display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" },
  cancelBtn: {
    padding: "8px 16px",
    border: "1px solid #ccc",
    backgroundColor: "#f5f5f5",
    borderRadius: "6px",
    cursor: "pointer",
  },
  submitBtn: {
    padding: "8px 16px",
    backgroundColor: "#1a73e8",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default ProjectManagementPage;
