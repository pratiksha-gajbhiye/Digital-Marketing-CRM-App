import React, { useState, useEffect } from "react";
import {
  getAllCampaigns,
  createCampaign,
  updateCampaign,
  softDeleteCampaign,
} from "../service/campaignService";

const CampaignPage = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [campaignForm, setCampaignForm] = useState({
    id: "",
    campaignName: "",
    type: "", // enum value (SEO, SOCIAL_MEDIA, etc.)
    platforms: "", // comma-separated string in form
    startDate: "",
    endDate: "",
    budget: "",
    objective: "",
    kpis: "",
    assignedEmployeeIds: "", // comma-separated string in form
  });
  const [showCampaignForm, setShowCampaignForm] = useState(false);

  // ---------- Load Data ----------
  const fetchData = async () => {
    try {
      const res = await getAllCampaigns();
      setCampaigns(res.data.filter((c) => !c.deleted)); // ignore soft deleted
    } catch (err) {
      console.error("Error fetching campaigns:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ---------- Save (Create/Update) ----------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert form values into backend format
    const payload = {
      campaignName: campaignForm.campaignName,
      type: campaignForm.type.toUpperCase(), // enum must match backend
      platforms: campaignForm.platforms
        ? campaignForm.platforms.split(",").map((p) => p.trim())
        : [],
      startDate: campaignForm.startDate || null, // LocalDate (yyyy-MM-dd)
      endDate: campaignForm.endDate || null,
      budget: campaignForm.budget ? parseFloat(campaignForm.budget) : null,
      objective: campaignForm.objective,
      kpis: campaignForm.kpis,
      assignedEmployeeIds: campaignForm.assignedEmployeeIds
        ? campaignForm.assignedEmployeeIds.split(",").map((id) => Number(id.trim()))
        : [],
    };

    try {
      if (campaignForm.id) {
        await updateCampaign(campaignForm.id, payload);
      } else {
        await createCampaign(payload);
      }
      setShowCampaignForm(false);
      resetForm();
      fetchData();
    } catch (err) {
      console.error("Error saving campaign:", err);
    }
  };

  // ---------- Edit ----------
  const handleEdit = (c) => {
    setCampaignForm({
      id: c.id,
      campaignName: c.campaignName,
      type: c.type,
      platforms: Array.isArray(c.platforms) ? c.platforms.join(", ") : "",
      startDate: c.startDate,
      endDate: c.endDate,
      budget: c.budget,
      objective: c.objective,
      kpis: c.kpis,
      assignedEmployeeIds: Array.isArray(c.assignedEmployeeIds)
        ? c.assignedEmployeeIds.join(", ")
        : "",
    });
    setShowCampaignForm(true);
  };

  // ---------- Soft Delete ----------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this campaign?")) return;
    try {
      await softDeleteCampaign(id);
      fetchData();
    } catch (err) {
      console.error("Error deleting campaign:", err);
    }
  };

  // ---------- Reset Form ----------
  const resetForm = () => {
    setCampaignForm({
      id: "",
      campaignName: "",
      type: "",
      platforms: "",
      startDate: "",
      endDate: "",
      budget: "",
      objective: "",
      kpis: "",
      assignedEmployeeIds: "",
    });
  };

  // ---------- Render ----------
  return (
    <div style={styles.container}>
      <div style={styles.dashboard}>
        <div style={styles.headerBox}>
          <h2 style={styles.pageHeader}>Campaign Management Dashboard</h2>
          <button style={styles.addButton} onClick={() => setShowCampaignForm(true)}>
            + Add Campaign
          </button>
        </div>

        {/* Campaigns Table */}
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Campaign Name</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Platforms</th>
              <th style={styles.th}>Start Date</th>
              <th style={styles.th}>End Date</th>
              <th style={styles.th}>Budget</th>
              <th style={styles.th}>Objective</th>
              <th style={styles.th}>KPIs</th>
              <th style={styles.th}>Assigned Employees</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.length === 0 ? (
              <tr>
                <td style={styles.td} colSpan={11} align="center">
                  No campaigns found.
                </td>
              </tr>
            ) : (
              campaigns.map((c) => (
                <tr key={c.id}>
                  <td style={styles.td}>{c.id}</td>
                  <td style={styles.td}>{c.campaignName}</td>
                  <td style={styles.td}>{c.type}</td>
                  <td style={styles.td}>
                    {Array.isArray(c.platforms) ? c.platforms.join(", ") : ""}
                  </td>
                  <td style={styles.td}>{c.startDate}</td>
                  <td style={styles.td}>{c.endDate}</td>
                  <td style={styles.td}>{c.budget}</td>
                  <td style={styles.td}>{c.objective}</td>
                  <td style={styles.td}>{c.kpis}</td>
                  <td style={styles.td}>
                    {Array.isArray(c.assignedEmployeeIds) ? c.assignedEmployeeIds.join(", ") : ""}
                  </td>
                  <td style={styles.td}>
                    <button style={styles.editBtn} onClick={() => handleEdit(c)}>
                      Edit
                    </button>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(c.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* ---------- Form Overlay ---------- */}
        {showCampaignForm && (
          <div style={styles.formOverlay}>
            <form style={styles.form} onSubmit={handleSubmit}>
              <h3 style={styles.formHeader}>
                {campaignForm.id ? "Edit Campaign" : "Add Campaign"}
              </h3>

              <input
                style={styles.input}
                placeholder="Campaign Name"
                value={campaignForm.campaignName}
                onChange={(e) => setCampaignForm({ ...campaignForm, campaignName: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Type (SEO, SOCIAL_MEDIA, etc.)"
                value={campaignForm.type}
                onChange={(e) => setCampaignForm({ ...campaignForm, type: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Platforms (comma separated)"
                value={campaignForm.platforms}
                onChange={(e) => setCampaignForm({ ...campaignForm, platforms: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Assigned Employee IDs (comma separated)"
                value={campaignForm.assignedEmployeeIds}
                onChange={(e) =>
                  setCampaignForm({
                    ...campaignForm,
                    assignedEmployeeIds: e.target.value,
                  })
                }
              />
              <input
                style={styles.input}
                type="date"
                value={campaignForm.startDate}
                onChange={(e) => setCampaignForm({ ...campaignForm, startDate: e.target.value })}
              />
              <input
                style={styles.input}
                type="date"
                value={campaignForm.endDate}
                onChange={(e) => setCampaignForm({ ...campaignForm, endDate: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Budget"
                type="number"
                value={campaignForm.budget}
                onChange={(e) => setCampaignForm({ ...campaignForm, budget: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="Objective"
                value={campaignForm.objective}
                onChange={(e) => setCampaignForm({ ...campaignForm, objective: e.target.value })}
              />
              <input
                style={styles.input}
                placeholder="KPIs"
                value={campaignForm.kpis}
                onChange={(e) => setCampaignForm({ ...campaignForm, kpis: e.target.value })}
              />

              <div style={styles.formActions}>
                <button
                  type="button"
                  style={styles.cancelBtn}
                  onClick={() => {
                    setShowCampaignForm(false);
                    resetForm();
                  }}
                >
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn}>
                  Save
                </button>
              </div>
            </form>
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
    width: "1000px",
    minHeight: "600px",
    backgroundColor: "#fff",
    borderRadius: "20px",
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

export default CampaignPage;
