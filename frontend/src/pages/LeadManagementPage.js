// src/pages/LeadManagementPage.js
import React, { useState, useEffect } from "react";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import { getAllLeads, createLead, updateLead, softDeleteLead } from "../service/leadService";

const LeadManagementPage = () => {
  const [leads, setLeads] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    leadSource: "",
    status: "",
    priority: "",
    followUpSchedule: "",
    notes: "",
  });

  const fetchData = async () => {
    const res = await getAllLeads();
    setLeads(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = () => {
    setEditing(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      leadSource: "",
      status: "",
      priority: "",
      followUpSchedule: "",
      notes: "",
    });
    setOpenForm(true);
  };

  const handleEdit = (lead) => {
    setEditing(lead);
    setFormData({ ...lead });
    setOpenForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await updateLead(editing.id, formData);
    } else {
      await createLead(formData);
    }
    setOpenForm(false);
    fetchData();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Mark this lead as deleted?")) {
      await softDeleteLead(id);
      fetchData();
    }
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <div style={styles.pageContainer}>
        <div style={styles.headerBox}>
          <h2 style={styles.pageHeader}>Lead Management</h2>
          <button style={styles.addButton} onClick={handleAdd}>
            + Add Lead
          </button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Source</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Priority</th>
              <th style={styles.th}>Follow-up</th>
              <th style={styles.th}>Notes</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 ? (
              <tr>
                <td style={styles.td} colSpan="9" align="center">
                  No leads found
                </td>
              </tr>
            ) : (
              leads.map((l) => (
                <tr key={l.id}>
                  <td style={styles.td}>{l.name}</td>
                  <td style={styles.td}>{l.email}</td>
                  <td style={styles.td}>{l.phone}</td>
                  <td style={styles.td}>{l.leadSource}</td>
                  <td style={styles.td}>{l.status}</td>
                  <td style={styles.td}>{l.priority}</td>
                  <td style={styles.td}>{l.followUpSchedule}</td>
                  <td style={styles.td}>{l.notes}</td>
                  <td style={styles.td}>
                    <button style={styles.editBtn} onClick={() => handleEdit(l)}>
                      Edit
                    </button>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(l.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {openForm && (
          <div style={styles.formOverlay}>
            <form style={styles.form} onSubmit={handleSubmit}>
              <h3 style={styles.formHeader}>{editing ? "Edit Lead" : "Add Lead"}</h3>
              <input
                style={styles.input}
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Lead Source"
                value={formData.leadSource}
                onChange={(e) => setFormData({ ...formData, leadSource: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Status"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Priority"
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              />
              <input
                style={styles.input}
                type="datetime-local"
                value={formData.followUpSchedule}
                onChange={(e) => setFormData({ ...formData, followUpSchedule: e.target.value })}
              />
              <textarea
                style={styles.textarea}
                placeholder="Notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />

              <div style={styles.formActions}>
                <button type="button" style={styles.cancelBtn} onClick={() => setOpenForm(false)}>
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  {editing ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

const styles = {
  pageContainer: {
    padding: "25px",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
  },
  headerBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  pageHeader: {
    color: "#1a73e8",
    fontWeight: "700",
    fontSize: "24px",
  },
  addButton: {
    backgroundColor: "#1a73e8",
    color: "#fff",
    padding: "8px 18px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "0.2s",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    fontSize: "13px", // smaller font
  },
  th: {
    backgroundColor: "#e8f0fe",
    color: "#1a73e8",
    padding: "10px 8px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "16px", // increased header font size
  },
  td: {
    padding: "8px",
    borderBottom: "1px solid #eee",
    fontSize: "13px",
    whiteSpace: "normal", // allow wrapping
    wordBreak: "break-word", // break long words
    maxWidth: "150px", // optional: limit cell width
  },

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
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
  },
  formHeader: {
    marginBottom: "10px",
    color: "#1a73e8",
    fontSize: "20px",
    fontWeight: "600",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  textarea: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minHeight: "70px",
    fontSize: "14px",
  },
  formActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "10px",
  },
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

export default LeadManagementPage;
