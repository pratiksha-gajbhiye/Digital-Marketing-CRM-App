// src/pages/PerformanceManagementPage.js
import React, { useState, useEffect } from "react";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import {
  getPerformances,
  createPerformance,
  updatePerformance,
  deletePerformance,
  getByCategory,
} from "../service/performanceService";

const PerformanceManagementPage = () => {
  const [performances, setPerformances] = useState([]);
  const [filteredPerformances, setFilteredPerformances] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState(initForm());
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Field configuration with labels and placeholders
  const fieldConfig = {
    campaignName: {
      label: "Campaign Name",
      placeholder: "Enter campaign name (e.g., Summer Sale 2024)",
      type: "text",
      required: true,
    },
    category: {
      label: "Category",
      placeholder: "Select marketing category",
      type: "select",
      options: [
        "PPC",
        "SEO",
        "Social Media",
        "Email Marketing",
        "Content Marketing",
        "Affiliate Marketing",
      ],
      required: true,
    },
    impressions: {
      label: "Impressions",
      placeholder: "Enter number of impressions",
      type: "number",
      helper: "Total number of times ad was shown",
    },
    clicks: {
      label: "Clicks",
      placeholder: "Enter number of clicks",
      type: "number",
      helper: "Total clicks received",
    },
    ctr: {
      label: "CTR (%)",
      placeholder: "Enter Click-Through Rate",
      type: "number",
      helper: "Click-Through Rate percentage",
    },
    cpl: {
      label: "CPL (₹)",
      placeholder: "Enter Cost Per Lead",
      type: "number",
      helper: "Cost per lead in rupees",
    },
    cpa: {
      label: "CPA (₹)",
      placeholder: "Enter Cost Per Acquisition",
      type: "number",
      helper: "Cost per acquisition in rupees",
    },
    keywordRank: {
      label: "Keyword Rank",
      placeholder: "Enter average keyword ranking",
      type: "number",
      helper: "Average position in search results (1-100)",
    },
    backlinks: {
      label: "Backlinks",
      placeholder: "Enter number of backlinks",
      type: "number",
      helper: "Total backlinks acquired",
    },
    organicTraffic: {
      label: "Organic Traffic",
      placeholder: "Enter organic traffic count",
      type: "number",
      helper: "Monthly organic visitors",
    },
    engagement: {
      label: "Engagement Rate (%)",
      placeholder: "Enter engagement rate",
      type: "number",
      helper: "Social media engagement percentage",
    },
    followers: {
      label: "Followers",
      placeholder: "Enter follower count",
      type: "number",
      helper: "Total social media followers",
    },
    reach: {
      label: "Reach",
      placeholder: "Enter reach count",
      type: "number",
      helper: "Total number of people reached",
    },
    openRate: {
      label: "Open Rate (%)",
      placeholder: "Enter email open rate",
      type: "number",
      helper: "Email open rate percentage",
    },
    emailCtr: {
      label: "Email CTR (%)",
      placeholder: "Enter email click-through rate",
      type: "number",
      helper: "Email click-through rate percentage",
    },
    unsubscribes: {
      label: "Unsubscribes",
      placeholder: "Enter number of unsubscribes",
      type: "number",
      helper: "Total email unsubscribes",
    },
  };

  // Initialize form
  function initForm() {
    return {
      campaignName: "",
      category: "",
      impressions: "",
      clicks: "",
      ctr: "",
      cpl: "",
      cpa: "",
      keywordRank: "",
      backlinks: "",
      organicTraffic: "",
      engagement: "",
      followers: "",
      reach: "",
      openRate: "",
      emailCtr: "",
      unsubscribes: "",
    };
  }

  // Fetch performances
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getPerformances();
      setPerformances(res.data || []);
      setFilteredPerformances(res.data || []);
    } catch (err) {
      console.error("Error fetching performances:", err);
      showMessage("Failed to load performance records.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter performances based on search and filters
  useEffect(() => {
    let filtered = performances;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (performance) =>
          performance.campaignName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          performance.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter) {
      filtered = filtered.filter((performance) => performance.category === categoryFilter);
    }

    setFilteredPerformances(filtered);
  }, [performances, searchTerm, categoryFilter]);

  const showMessage = (message, type = "success") => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData(initForm());
    setErrors({});
    setOpenForm(true);
  };

  const handleEdit = (perf) => {
    setEditing(perf);
    setFormData({
      campaignName: perf.campaignName || "",
      category: perf.category || "",
      impressions: perf.impressions || "",
      clicks: perf.clicks || "",
      ctr: perf.ctr || "",
      cpl: perf.cpl || "",
      cpa: perf.cpa || "",
      keywordRank: perf.keywordRank || "",
      backlinks: perf.backlinks || "",
      organicTraffic: perf.organicTraffic || "",
      engagement: perf.engagement || "",
      followers: perf.followers || "",
      reach: perf.reach || "",
      openRate: perf.openRate || "",
      emailCtr: perf.emailCtr || "",
      unsubscribes: perf.unsubscribes || "",
    });
    setErrors({});
    setOpenForm(true);
  };

  // Convert empty string "" → null before sending API
  const sanitizeFormData = (data) => {
    const cleaned = {};
    Object.keys(data).forEach((key) => {
      cleaned[key] = data[key] === "" ? null : data[key];
    });
    return cleaned;
  };

  // Validation function
  const validateForm = () => {
    let tempErrors = {};

    // Required fields
    if (!formData.campaignName?.trim()) {
      tempErrors.campaignName = "Campaign name is required";
    }

    if (!formData.category) {
      tempErrors.category = "Category is required";
    }

    // Numeric fields validation
    const numericFields = [
      "impressions",
      "clicks",
      "ctr",
      "cpl",
      "cpa",
      "keywordRank",
      "backlinks",
      "organicTraffic",
      "engagement",
      "followers",
      "reach",
      "openRate",
      "emailCtr",
      "unsubscribes",
    ];

    numericFields.forEach((field) => {
      if (formData[field] !== "" && formData[field] != null) {
        const value = parseFloat(formData[field]);
        if (isNaN(value)) {
          tempErrors[field] = `${fieldConfig[field].label} must be a valid number`;
        } else if (value < 0) {
          tempErrors[field] = `${fieldConfig[field].label} cannot be negative`;
        }

        // Specific validations
        if (["ctr", "engagement", "openRate", "emailCtr"].includes(field)) {
          if (value > 100) {
            tempErrors[field] = `${fieldConfig[field].label} cannot exceed 100%`;
          }
        }

        if (field === "keywordRank" && (value < 1 || value > 100)) {
          tempErrors[field] = `${fieldConfig[field].label} must be between 1 and 100`;
        }
      }
    });

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const cleanedData = sanitizeFormData(formData);

      if (editing) {
        await updatePerformance(editing.id, cleanedData);
        showMessage("Performance updated successfully!");
      } else {
        await createPerformance(cleanedData);
        showMessage("Performance created successfully!");
      }
      setOpenForm(false);
      fetchData();
    } catch (err) {
      console.error("Error saving performance:", err);
      showMessage("Failed to save performance.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this performance record?")) {
      setLoading(true);
      try {
        await deletePerformance(id);
        showMessage("Performance deleted successfully!");
        fetchData();
      } catch (err) {
        console.error("Error deleting performance:", err);
        showMessage("Failed to delete performance.", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCategoryFilter = async (category) => {
    setCategoryFilter(category);
    if (category) {
      setLoading(true);
      try {
        const res = await getByCategory(category);
        setFilteredPerformances(res.data || []);
      } catch (err) {
        console.error("Error filtering by category:", err);
        showMessage("Failed to filter by category.", "error");
      } finally {
        setLoading(false);
      }
    } else {
      setFilteredPerformances(performances);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("");
    setFilteredPerformances(performances);
  };

  // Format numbers for display
  const formatNumber = (value) => {
    if (value === null || value === undefined || value === "") return "N/A";
    return new Intl.NumberFormat().format(value);
  };

  const formatPercentage = (value) => {
    if (value === null || value === undefined || value === "") return "N/A";
    return `${parseFloat(value).toFixed(1)}%`;
  };

  const formatCurrency = (value) => {
    if (value === null || value === undefined || value === "") return "N/A";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  // Get unique categories for filter
  const uniqueCategories = [...new Set(performances.map((p) => p.category))].filter(Boolean);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <div style={styles.pageContainer}>
        {/* Header Section */}
        <div style={styles.headerSection}>
          <div style={styles.headerContent}>
            <div style={styles.headerText}>
              <h1 style={styles.pageTitle}>Performance Management</h1>
              <p style={styles.pageSubtitle}>
                Manage and track all marketing campaign performances in one place
              </p>
            </div>
            <div style={styles.headerActions}>
              <button style={styles.primaryButton} onClick={handleAdd} disabled={loading}>
                {loading ? "Loading..." : "+ Add Performance"}
              </button>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && <div style={styles.successMessage}>{successMessage}</div>}

        {/* Filters Section */}
        <div style={styles.filtersContainer}>
          <div style={styles.filterGroup}>
            <input
              type="text"
              placeholder="Search campaigns or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />

            <select
              value={categoryFilter}
              onChange={(e) => handleCategoryFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="">All Categories</option>
              {uniqueCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <button onClick={clearFilters} style={styles.clearFilterButton}>
              Clear Filters
            </button>
          </div>

          <div style={styles.resultsInfo}>
            Showing {filteredPerformances.length} of {performances.length} records
            {categoryFilter && ` • Category: ${categoryFilter}`}
          </div>
        </div>

        {loading && <div style={styles.loadingBar}></div>}

        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Campaign</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Impressions</th>
                <th style={styles.th}>Clicks</th>
                <th style={styles.th}>CTR</th>
                <th style={styles.th}>CPL</th>
                <th style={styles.th}>CPA</th>
                <th style={styles.th}>Keyword Rank</th>
                <th style={styles.th}>Backlinks</th>
                <th style={styles.th}>Organic Traffic</th>
                <th style={styles.th}>Engagement</th>
                <th style={styles.th}>Followers</th>
                <th style={styles.th}>Reach</th>
                <th style={styles.th}>Open Rate</th>
                <th style={styles.th}>Email CTR</th>
                <th style={styles.th}>Unsubscribes</th>
                <th style={styles.th}>Created Date</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPerformances.length === 0 ? (
                <tr>
                  <td style={styles.td} colSpan="18" align="center">
                    {loading ? "Loading performance data..." : "No performance records found"}
                  </td>
                </tr>
              ) : (
                filteredPerformances.map((p) => (
                  <tr key={p.id} style={styles.tableRow}>
                    <td style={styles.td}>
                      <div style={styles.campaignCell}>
                        <strong style={styles.campaignName}>{p.campaignName}</strong>
                        <div style={styles.campaignId}>ID: {p.id}</div>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span
                        style={{
                          ...styles.categoryTag,
                          backgroundColor: getCategoryColor(p.category),
                        }}
                      >
                        {p.category}
                      </span>
                    </td>
                    <td style={styles.td}>{formatNumber(p.impressions)}</td>
                    <td style={styles.td}>{formatNumber(p.clicks)}</td>
                    <td style={styles.td}>{formatPercentage(p.ctr)}</td>
                    <td style={styles.td}>{formatCurrency(p.cpl)}</td>
                    <td style={styles.td}>{formatCurrency(p.cpa)}</td>
                    <td style={styles.td}>{formatNumber(p.keywordRank)}</td>
                    <td style={styles.td}>{formatNumber(p.backlinks)}</td>
                    <td style={styles.td}>{formatNumber(p.organicTraffic)}</td>
                    <td style={styles.td}>{formatPercentage(p.engagement)}</td>
                    <td style={styles.td}>{formatNumber(p.followers)}</td>
                    <td style={styles.td}>{formatNumber(p.reach)}</td>
                    <td style={styles.td}>{formatPercentage(p.openRate)}</td>
                    <td style={styles.td}>{formatPercentage(p.emailCtr)}</td>
                    <td style={styles.td}>{formatNumber(p.unsubscribes)}</td>
                    <td style={styles.td}>{formatDate(p.createdAt)}</td>
                    <td style={styles.td}>
                      <div style={styles.actionButtons}>
                        <button
                          style={styles.editBtn}
                          onClick={() => handleEdit(p)}
                          disabled={loading}
                        >
                          Edit
                        </button>
                        <button
                          style={styles.deleteBtn}
                          onClick={() => handleDelete(p.id)}
                          disabled={loading}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Enhanced Form Modal */}
        {openForm && (
          <div style={styles.formOverlay}>
            <form style={styles.form} onSubmit={handleSubmit}>
              <div style={styles.formHeader}>
                <h3 style={styles.formTitle}>
                  {editing ? "Edit Performance" : "Add New Performance"}
                </h3>
                <button type="button" style={styles.closeButton} onClick={() => setOpenForm(false)}>
                  ×
                </button>
              </div>

              <div style={styles.formContent}>
                {/* Column 1 */}
                <div style={styles.formColumn}>
                  {/* Campaign Name */}
                  <div style={styles.formField}>
                    <label style={styles.label}>
                      Campaign Name
                      <span style={styles.required}>*</span>
                    </label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.campaignName ? "#ea4335" : "#ddd",
                      }}
                      type="text"
                      placeholder="Enter campaign name"
                      value={formData.campaignName ?? ""}
                      onChange={(e) => setFormData({ ...formData, campaignName: e.target.value })}
                    />
                    {errors.campaignName && (
                      <div style={styles.errorText}>{errors.campaignName}</div>
                    )}
                  </div>

                  {/* Category */}
                  <div style={styles.formField}>
                    <label style={styles.label}>
                      Category
                      <span style={styles.required}>*</span>
                    </label>
                    <select
                      style={{
                        ...styles.input,
                        ...styles.select,
                        borderColor: errors.category ? "#ea4335" : "#ddd",
                      }}
                      value={formData.category || ""}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="">Select marketing category</option>
                      {fieldConfig.category.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.category && <div style={styles.errorText}>{errors.category}</div>}
                  </div>

                  {/* Impressions */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Impressions</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.impressions ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter number of impressions"
                      value={formData.impressions ?? ""}
                      onChange={(e) => setFormData({ ...formData, impressions: e.target.value })}
                    />
                    {errors.impressions && <div style={styles.errorText}>{errors.impressions}</div>}
                    <div style={styles.helperText}>Total number of times ad was shown</div>
                  </div>

                  {/* Clicks */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Clicks</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.clicks ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter number of clicks"
                      value={formData.clicks ?? ""}
                      onChange={(e) => setFormData({ ...formData, clicks: e.target.value })}
                    />
                    {errors.clicks && <div style={styles.errorText}>{errors.clicks}</div>}
                    <div style={styles.helperText}>Total clicks received</div>
                  </div>

                  {/* CTR */}
                  <div style={styles.formField}>
                    <label style={styles.label}>CTR (%)</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.ctr ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter Click-Through Rate"
                      value={formData.ctr ?? ""}
                      onChange={(e) => setFormData({ ...formData, ctr: e.target.value })}
                    />
                    {errors.ctr && <div style={styles.errorText}>{errors.ctr}</div>}
                    <div style={styles.helperText}>Click-Through Rate percentage</div>
                  </div>

                  {/* CPL */}
                  <div style={styles.formField}>
                    <label style={styles.label}>CPL (₹)</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.cpl ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter Cost Per Lead"
                      value={formData.cpl ?? ""}
                      onChange={(e) => setFormData({ ...formData, cpl: e.target.value })}
                    />
                    {errors.cpl && <div style={styles.errorText}>{errors.cpl}</div>}
                    <div style={styles.helperText}>Cost per lead in rupees</div>
                  </div>

                  {/* CPA */}
                  <div style={styles.formField}>
                    <label style={styles.label}>CPA (₹)</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.cpa ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter Cost Per Acquisition"
                      value={formData.cpa ?? ""}
                      onChange={(e) => setFormData({ ...formData, cpa: e.target.value })}
                    />
                    {errors.cpa && <div style={styles.errorText}>{errors.cpa}</div>}
                    <div style={styles.helperText}>Cost per acquisition in rupees</div>
                  </div>
                </div>

                {/* Column 2 */}
                <div style={styles.formColumn}>
                  {/* Keyword Rank */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Keyword Rank</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.keywordRank ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter average keyword ranking"
                      value={formData.keywordRank ?? ""}
                      onChange={(e) => setFormData({ ...formData, keywordRank: e.target.value })}
                    />
                    {errors.keywordRank && <div style={styles.errorText}>{errors.keywordRank}</div>}
                    <div style={styles.helperText}>Average position in search results (1-100)</div>
                  </div>

                  {/* Backlinks */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Backlinks</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.backlinks ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter number of backlinks"
                      value={formData.backlinks ?? ""}
                      onChange={(e) => setFormData({ ...formData, backlinks: e.target.value })}
                    />
                    {errors.backlinks && <div style={styles.errorText}>{errors.backlinks}</div>}
                    <div style={styles.helperText}>Total backlinks acquired</div>
                  </div>

                  {/* Organic Traffic */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Organic Traffic</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.organicTraffic ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter organic traffic count"
                      value={formData.organicTraffic ?? ""}
                      onChange={(e) => setFormData({ ...formData, organicTraffic: e.target.value })}
                    />
                    {errors.organicTraffic && (
                      <div style={styles.errorText}>{errors.organicTraffic}</div>
                    )}
                    <div style={styles.helperText}>Monthly organic visitors</div>
                  </div>

                  {/* Engagement */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Engagement Rate (%)</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.engagement ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter engagement rate"
                      value={formData.engagement ?? ""}
                      onChange={(e) => setFormData({ ...formData, engagement: e.target.value })}
                    />
                    {errors.engagement && <div style={styles.errorText}>{errors.engagement}</div>}
                    <div style={styles.helperText}>Social media engagement percentage</div>
                  </div>

                  {/* Followers */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Followers</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.followers ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter follower count"
                      value={formData.followers ?? ""}
                      onChange={(e) => setFormData({ ...formData, followers: e.target.value })}
                    />
                    {errors.followers && <div style={styles.errorText}>{errors.followers}</div>}
                    <div style={styles.helperText}>Total social media followers</div>
                  </div>

                  {/* Reach */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Reach</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.reach ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter reach count"
                      value={formData.reach ?? ""}
                      onChange={(e) => setFormData({ ...formData, reach: e.target.value })}
                    />
                    {errors.reach && <div style={styles.errorText}>{errors.reach}</div>}
                    <div style={styles.helperText}>Total number of people reached</div>
                  </div>

                  {/* Open Rate */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Open Rate (%)</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.openRate ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter email open rate"
                      value={formData.openRate ?? ""}
                      onChange={(e) => setFormData({ ...formData, openRate: e.target.value })}
                    />
                    {errors.openRate && <div style={styles.errorText}>{errors.openRate}</div>}
                    <div style={styles.helperText}>Email open rate percentage</div>
                  </div>

                  {/* Email CTR */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Email CTR (%)</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.emailCtr ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter email click-through rate"
                      value={formData.emailCtr ?? ""}
                      onChange={(e) => setFormData({ ...formData, emailCtr: e.target.value })}
                    />
                    {errors.emailCtr && <div style={styles.errorText}>{errors.emailCtr}</div>}
                    <div style={styles.helperText}>Email click-through rate percentage</div>
                  </div>

                  {/* Unsubscribes */}
                  <div style={styles.formField}>
                    <label style={styles.label}>Unsubscribes</label>
                    <input
                      style={{
                        ...styles.input,
                        borderColor: errors.unsubscribes ? "#ea4335" : "#ddd",
                      }}
                      type="number"
                      placeholder="Enter number of unsubscribes"
                      value={formData.unsubscribes ?? ""}
                      onChange={(e) => setFormData({ ...formData, unsubscribes: e.target.value })}
                    />
                    {errors.unsubscribes && (
                      <div style={styles.errorText}>{errors.unsubscribes}</div>
                    )}
                    <div style={styles.helperText}>Total email unsubscribes</div>
                  </div>
                </div>
              </div>

              <div style={styles.formActions}>
                <button
                  type="button"
                  style={styles.cancelBtn}
                  onClick={() => setOpenForm(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button type="submit" style={styles.submitBtn} disabled={loading}>
                  {loading ? "Saving..." : editing ? "Update Performance" : "Create Performance"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

// Helper function for category colors
const getCategoryColor = (category) => {
  const colors = {
    PPC: "#4285f4",
    SEO: "#34a853",
    "Social Media": "#ea4335",
    "Email Marketing": "#fbbc05",
    "Content Marketing": "#8e44ad",
    "Affiliate Marketing": "#e67e22",
  };
  return colors[category] || "#95a5a6";
};

const styles = {
  pageContainer: {
    padding: "20px",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  headerSection: {
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "25px",
    marginBottom: "25px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  headerContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: "20px",
  },
  headerText: {
    flex: 1,
  },
  pageTitle: {
    color: "#1a73e8",
    fontWeight: "700",
    fontSize: "24px",
    margin: "0 0 8px 0",
    lineHeight: 1.2,
  },
  pageSubtitle: {
    color: "#5f6368",
    fontSize: "16px",
    margin: 0,
    fontWeight: "500",
    lineHeight: 1.5,
  },
  headerActions: {
    display: "flex",
    alignItems: "center",
  },
  primaryButton: {
    backgroundColor: "#1a73e8",
    color: "#fff",
    padding: "12px 24px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 4px rgba(26, 115, 232, 0.3)",
    minWidth: "140px",
    textAlign: "center",
  },
  successMessage: {
    backgroundColor: "#34a853",
    color: "white",
    padding: "12px 20px",
    borderRadius: "6px",
    marginBottom: "20px",
    fontWeight: "600",
    textAlign: "center",
    fontSize: "14px",
  },
  filtersContainer: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  filterGroup: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  searchInput: {
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
    minWidth: "250px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  filterSelect: {
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
    minWidth: "150px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  clearFilterButton: {
    padding: "10px 16px",
    backgroundColor: "#5f6368",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  },
  resultsInfo: {
    marginTop: "12px",
    color: "#5f6368",
    fontSize: "14px",
    fontWeight: "500",
  },
  loadingBar: {
    height: "3px",
    backgroundColor: "#1a73e8",
    borderRadius: "2px",
    marginBottom: "20px",
    animation: "pulse 1.5s ease-in-out infinite",
  },
  tableContainer: {
    backgroundColor: "white",
    borderRadius: "8px",
    overflow: "auto",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
    minWidth: "1500px",
  },
  th: {
    backgroundColor: "#1a73e8",
    color: "white",
    padding: "12px 8px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "14px",
    borderBottom: "2px solid #e0e0e0",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "12px 8px",
    borderBottom: "1px solid #f0f0f0",
    fontSize: "14px",
    whiteSpace: "nowrap",
  },
  tableRow: {
    transition: "background-color 0.2s ease",
  },
  campaignCell: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    minWidth: "150px",
  },
  campaignName: {
    color: "#202124",
    fontWeight: "600",
    fontSize: "14px",
  },
  campaignId: {
    fontSize: "12px",
    color: "#5f6368",
  },
  categoryTag: {
    padding: "4px 8px",
    borderRadius: "20px",
    color: "white",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
  },
  actionButtons: {
    display: "flex",
    gap: "8px",
  },
  editBtn: {
    padding: "6px 12px",
    backgroundColor: "#f9ab00",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    transition: "all 0.2s ease",
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#ea4335",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    transition: "all 0.2s ease",
  },
  formOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    padding: "20px",
  },
  form: {
    backgroundColor: "#fff",
    borderRadius: "8px",
    width: "100%",
    maxWidth: "800px",
    maxHeight: "90vh",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  },
  formHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 24px",
    backgroundColor: "#1a73e8",
    color: "white",
  },
  formTitle: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "600",
  },
  closeButton: {
    background: "none",
    border: "none",
    color: "white",
    fontSize: "24px",
    cursor: "pointer",
    padding: 0,
    width: "30px",
    height: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  formContent: {
    padding: "24px",
    overflowY: "auto",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  formColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  formField: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#202124",
    marginBottom: "2px",
  },
  required: {
    color: "#ea4335",
    marginLeft: "2px",
  },
  input: {
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
    transition: "border-color 0.2s ease",
    backgroundColor: "#fff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  select: {
    cursor: "pointer",
  },
  helperText: {
    fontSize: "12px",
    color: "#5f6368",
    fontStyle: "italic",
  },
  errorText: {
    fontSize: "12px",
    color: "#ea4335",
    fontWeight: "500",
  },
  formActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    padding: "20px 24px",
    backgroundColor: "#f8f9fa",
    borderTop: "1px solid #f0f0f0",
  },
  cancelBtn: {
    padding: "10px 20px",
    border: "1px solid #dadce0",
    backgroundColor: "transparent",
    color: "#5f6368",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    transition: "all 0.2s ease",
  },
  submitBtn: {
    padding: "10px 24px",
    backgroundColor: "#1a73e8",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    transition: "all 0.2s ease",
  },
};

// Add hover effects
styles.primaryButton = {
  ...styles.primaryButton,
  ":hover": {
    backgroundColor: "#1557b0",
    transform: "translateY(-1px)",
    boxShadow: "0 4px 8px rgba(26, 115, 232, 0.4)",
  },
};

styles.editBtn = {
  ...styles.editBtn,
  ":hover": {
    backgroundColor: "#e6a200",
    transform: "translateY(-1px)",
  },
};

styles.deleteBtn = {
  ...styles.deleteBtn,
  ":hover": {
    backgroundColor: "#d33426",
    transform: "translateY(-1px)",
  },
};

styles.clearFilterButton = {
  ...styles.clearFilterButton,
  ":hover": {
    backgroundColor: "#3c4043",
  },
};

styles.cancelBtn = {
  ...styles.cancelBtn,
  ":hover": {
    backgroundColor: "#f1f3f4",
  },
};

styles.submitBtn = {
  ...styles.submitBtn,
  ":hover": {
    backgroundColor: "#1557b0",
    transform: "translateY(-1px)",
  },
};

styles.input = {
  ...styles.input,
  ":focus": {
    outline: "none",
    borderColor: "#1a73e8",
    backgroundColor: "white",
    boxShadow: "0 0 0 3px rgba(26, 115, 232, 0.1)",
  },
};

styles.tableRow = {
  ...styles.tableRow,
  ":hover": {
    backgroundColor: "#f8f9fa",
  },
};

export default PerformanceManagementPage;
