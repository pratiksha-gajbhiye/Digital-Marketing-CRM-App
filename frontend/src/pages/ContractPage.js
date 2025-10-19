import React, { useState, useEffect } from "react";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import ContractService from "../service/contractService";
import { getAllClients } from "../service/clientService";

const ContractManagementPage = () => {
  const [contracts, setContracts] = useState([]);
  const [filteredContracts, setFilteredContracts] = useState([]);
  const [clients, setClients] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState(initForm());
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [viewMode, setViewMode] = useState("table");
  const [clientLoading, setClientLoading] = useState(false);

  // Status options
  const statusOptions = ["DRAFT", "ACTIVE", "COMPLETED", "EXPIRED"];

  // Initialize form
  function initForm() {
    return {
      contractNumber: "",
      title: "",
      description: "",
      projectName: "",
      projectStartDate: "",
      projectEndDate: "",
      projectManager: "",
      contractValue: "",
      currency: "USD",
      paymentTerms: "",
      billingCycle: "",
      status: "DRAFT",
      signedDate: "",
      expiryDate: "",
      renewalTerms: "",
      terminationClause: "",
      confidentialityClause: "",
      slaDetails: "",
      governingLaw: "",
      fileName: "",
      filePath: "",
      clientBusinessName: "",
      clientContactPerson: "",
      client: null,
    };
  }

  // Fetch contracts
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await ContractService.getAllContracts();
      setContracts(response.data || []);
      setFilteredContracts(response.data || []);
    } catch (err) {
      console.error("Error fetching contracts:", err);
      showMessage("Failed to load contracts.", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    setClientLoading(true);
    try {
      const response = await getAllClients();
      setClients(response.data || []);
      console.log("Clients loaded successfully:", response.data);
    } catch (err) {
      console.error("Error fetching clients:", err);
      showMessage("Failed to load clients.", "error");
    } finally {
      setClientLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    fetchClients();
  }, []);

  // Filter contracts based on search and filters
  useEffect(() => {
    let filtered = contracts;

    if (searchTerm) {
      filtered = filtered.filter(
        (contract) =>
          contract.contractNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contract.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contract.projectName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contract.clientBusinessName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter) {
      filtered = filtered.filter((contract) => contract.status === statusFilter);
    }

    setFilteredContracts(filtered);
  }, [contracts, searchTerm, statusFilter]);

  // Handle client selection
  const handleClientChange = (clientId) => {
    if (!clientId) {
      setFormData({
        ...formData,
        clientBusinessName: "",
        clientContactPerson: "",
        client: null,
      });
      return;
    }

    const selectedClient = clients.find((client) => client.id === parseInt(clientId));
    if (selectedClient) {
      setFormData({
        ...formData,
        clientBusinessName: selectedClient.businessName || selectedClient.companyName || "",
        clientContactPerson: selectedClient.contactPerson || selectedClient.primaryContact || "",
        client: selectedClient,
      });
    }
  };

  const showMessage = (message, type = "success") => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const handleAdd = () => {
    setEditing(null);
    setFormData(initForm());
    setErrors({});
    setOpenForm(true);
  };

  const handleEdit = (contract) => {
    setEditing(contract);
    setFormData({
      contractNumber: contract.contractNumber || "",
      title: contract.title || "",
      description: contract.description || "",
      projectName: contract.projectName || "",
      projectStartDate: contract.projectStartDate || "",
      projectEndDate: contract.projectEndDate || "",
      projectManager: contract.projectManager || "",
      contractValue: contract.contractValue || "",
      currency: contract.currency || "USD",
      paymentTerms: contract.paymentTerms || "",
      billingCycle: contract.billingCycle || "",
      status: contract.status || "DRAFT",
      signedDate: contract.signedDate || "",
      expiryDate: contract.expiryDate || "",
      renewalTerms: contract.renewalTerms || "",
      terminationClause: contract.terminationClause || "",
      confidentialityClause: contract.confidentialityClause || "",
      slaDetails: contract.slaDetails || "",
      governingLaw: contract.governingLaw || "",
      fileName: contract.fileName || "",
      filePath: contract.filePath || "",
      clientBusinessName: contract.clientBusinessName || "",
      clientContactPerson: contract.clientContactPerson || "",
      client: contract.client || null,
    });
    setErrors({});
    setOpenForm(true);
  };

  const handleView = (contract) => {
    setEditing(contract);
    setFormData({
      contractNumber: contract.contractNumber || "",
      title: contract.title || "",
      description: contract.description || "",
      projectName: contract.projectName || "",
      projectStartDate: contract.projectStartDate || "",
      projectEndDate: contract.projectEndDate || "",
      projectManager: contract.projectManager || "",
      contractValue: contract.contractValue || "",
      currency: contract.currency || "USD",
      paymentTerms: contract.paymentTerms || "",
      billingCycle: contract.billingCycle || "",
      status: contract.status || "DRAFT",
      signedDate: contract.signedDate || "",
      expiryDate: contract.expiryDate || "",
      renewalTerms: contract.renewalTerms || "",
      terminationClause: contract.terminationClause || "",
      confidentialityClause: contract.confidentialityClause || "",
      slaDetails: contract.slaDetails || "",
      governingLaw: contract.governingLaw || "",
      fileName: contract.fileName || "",
      filePath: contract.filePath || "",
      clientBusinessName: contract.clientBusinessName || "",
      clientContactPerson: contract.clientContactPerson || "",
      client: contract.client || null,
    });
    setOpenForm(true);
  };

  // Validation function
  const validateForm = () => {
    let tempErrors = {};

    if (!formData.contractNumber?.trim()) {
      tempErrors.contractNumber = "Contract number is required";
    }
    if (!formData.title?.trim()) {
      tempErrors.title = "Contract title is required";
    }
    if (!formData.projectName?.trim()) {
      tempErrors.projectName = "Project name is required";
    }
    if (!formData.clientBusinessName?.trim()) {
      tempErrors.clientBusinessName = "Client business name is required";
    }

    if (formData.projectStartDate && formData.projectEndDate) {
      const startDate = new Date(formData.projectStartDate);
      const endDate = new Date(formData.projectEndDate);
      if (endDate < startDate) {
        tempErrors.projectEndDate = "Project end date cannot be before start date";
      }
    }

    if (formData.signedDate && formData.expiryDate) {
      const signedDate = new Date(formData.signedDate);
      const expiryDate = new Date(formData.expiryDate);
      if (expiryDate < signedDate) {
        tempErrors.expiryDate = "Expiry date cannot be before signed date";
      }
    }

    if (formData.contractValue && parseFloat(formData.contractValue) < 0) {
      tempErrors.contractValue = "Contract value cannot be negative";
    }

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
      const cleanedData = { ...formData };

      if (cleanedData.contractValue === "") cleanedData.contractValue = null;

      if (cleanedData.client) {
        cleanedData.clientBusinessName =
          cleanedData.client.businessName ||
          cleanedData.client.companyName ||
          cleanedData.clientBusinessName;
        cleanedData.clientContactPerson =
          cleanedData.client.contactPerson ||
          cleanedData.client.primaryContact ||
          cleanedData.clientContactPerson;
      }

      if (editing && editing.id) {
        await ContractService.updateContract(editing.id, cleanedData);
        showMessage("Contract updated successfully!");
      } else {
        await ContractService.createContract(cleanedData);
        showMessage("Contract created successfully!");
      }
      setOpenForm(false);
      fetchData();
    } catch (err) {
      console.error("Error saving contract:", err);
      showMessage("Failed to save contract.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this contract?")) {
      setLoading(true);
      try {
        await ContractService.deleteContract(id);
        showMessage("Contract deleted successfully!");
        fetchData();
      } catch (err) {
        console.error("Error deleting contract:", err);
        showMessage("Failed to delete contract.", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("");
    setFilteredContracts(contracts);
  };

  // Format currency
  const formatCurrency = (value, currency = "USD") => {
    if (!value) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
    }).format(value);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };

  // Get status color
  const getStatusColor = (status) => {
    const colors = {
      DRAFT: "#95a5a6",
      ACTIVE: "#27ae60",
      COMPLETED: "#3498db",
      EXPIRED: "#e74c3c",
    };
    return colors[status] || "#95a5a6";
  };

  // Get unique statuses for filter
  const uniqueStatuses = [...new Set(contracts.map((c) => c.status))].filter(Boolean);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <div style={styles.pageContainer}>
        {/* Header Section */}
        <div style={styles.headerSection}>
          <div style={styles.headerContent}>
            <div style={styles.headerText}>
              <h1 style={styles.pageTitle}>Contract Management</h1>
              <p style={styles.pageSubtitle}>
                Manage all client contracts, agreements, and legal documents
              </p>
            </div>
            <div style={styles.headerActions}>
              <div style={styles.viewToggle}>
                <button
                  style={{
                    ...styles.viewToggleBtn,
                    ...(viewMode === "table" ? styles.viewToggleActive : {}),
                  }}
                  onClick={() => setViewMode("table")}
                >
                  📊 Table
                </button>
                <button
                  style={{
                    ...styles.viewToggleBtn,
                    ...(viewMode === "card" ? styles.viewToggleActive : {}),
                  }}
                  onClick={() => setViewMode("card")}
                >
                  🗂️ Cards
                </button>
              </div>
              <button style={styles.primaryButton} onClick={handleAdd} disabled={loading}>
                {loading ? "Loading..." : "+ New Contract"}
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
              placeholder="Search contracts, projects, or clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={styles.filterSelect}
            >
              <option value="">All Statuses</option>
              {uniqueStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button onClick={clearFilters} style={styles.clearFilterButton}>
              Clear Filters
            </button>
          </div>

          <div style={styles.resultsInfo}>
            Showing {filteredContracts.length} of {contracts.length} contracts
            {statusFilter && ` • Status: ${statusFilter}`}
          </div>
        </div>

        {loading && <div style={styles.loadingBar}></div>}

        {/* Enhanced Table View with All Information */}
        {viewMode === "table" && (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Contract Details</th>
                  <th style={styles.th}>Project & Client</th>
                  <th style={styles.th}>Financial Info</th>
                  <th style={styles.th}>Dates & Status</th>
                  <th style={styles.th}>Legal & Files</th>
                  <th style={styles.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.length === 0 ? (
                  <tr>
                    <td style={styles.td} colSpan="6" align="center">
                      {loading ? "Loading contracts..." : "No contracts found"}
                    </td>
                  </tr>
                ) : (
                  filteredContracts.map((contract) => (
                    <tr key={contract.id} style={styles.tableRow}>
                      {/* Contract Details Column */}
                      <td style={styles.td}>
                        <div style={styles.detailSection}>
                          <div style={styles.detailRow}>
                            <strong style={styles.contractNumber}>
                              #{contract.contractNumber}
                            </strong>
                          </div>
                          <div style={styles.detailRow}>
                            <strong style={styles.contractTitle}>{contract.title}</strong>
                          </div>
                          {contract.description && (
                            <div style={styles.detailRow}>
                              <span style={styles.contractDescription}>
                                {contract.description.length > 80
                                  ? `${contract.description.substring(0, 80)}...`
                                  : contract.description}
                              </span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Project & Client Column */}
                      <td style={styles.td}>
                        <div style={styles.detailSection}>
                          <div style={styles.detailRow}>
                            <strong>Project:</strong>
                            <span>{contract.projectName || "N/A"}</span>
                          </div>
                          {contract.projectManager && (
                            <div style={styles.detailRow}>
                              <strong>Manager:</strong>
                              <span>{contract.projectManager}</span>
                            </div>
                          )}
                          <div style={styles.detailRow}>
                            <strong>Client:</strong>
                            <span>{contract.clientBusinessName}</span>
                          </div>
                          {contract.clientContactPerson && (
                            <div style={styles.detailRow}>
                              <strong>Contact:</strong>
                              <span>{contract.clientContactPerson}</span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Financial Information Column */}
                      <td style={styles.td}>
                        <div style={styles.detailSection}>
                          <div style={styles.detailRow}>
                            <strong>Value:</strong>
                            <span style={styles.contractValue}>
                              {formatCurrency(contract.contractValue, contract.currency)}
                            </span>
                          </div>
                          <div style={styles.detailRow}>
                            <strong>Currency:</strong>
                            <span>{contract.currency || "USD"}</span>
                          </div>
                          {contract.paymentTerms && (
                            <div style={styles.detailRow}>
                              <strong>Payment:</strong>
                              <span>{contract.paymentTerms}</span>
                            </div>
                          )}
                          {contract.billingCycle && (
                            <div style={styles.detailRow}>
                              <strong>Billing:</strong>
                              <span>{contract.billingCycle}</span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Dates & Status Column */}
                      <td style={styles.td}>
                        <div style={styles.detailSection}>
                          <div style={styles.detailRow}>
                            <strong>Start:</strong>
                            <span>{formatDate(contract.projectStartDate)}</span>
                          </div>
                          <div style={styles.detailRow}>
                            <strong>End:</strong>
                            <span>{formatDate(contract.projectEndDate)}</span>
                          </div>
                          {contract.signedDate && (
                            <div style={styles.detailRow}>
                              <strong>Signed:</strong>
                              <span>{formatDate(contract.signedDate)}</span>
                            </div>
                          )}
                          {contract.expiryDate && (
                            <div style={styles.detailRow}>
                              <strong>Expires:</strong>
                              <span>{formatDate(contract.expiryDate)}</span>
                            </div>
                          )}
                          {contract.renewalTerms && (
                            <div style={styles.detailRow}>
                              <strong>Renewal:</strong>
                              <span>{contract.renewalTerms}</span>
                            </div>
                          )}
                          <div style={styles.detailRow}>
                            <span
                              style={{
                                ...styles.statusTag,
                                backgroundColor: getStatusColor(contract.status),
                              }}
                            >
                              {contract.status}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Legal & Files Column */}
                      <td style={styles.td}>
                        <div style={styles.detailSection}>
                          {contract.terminationClause && (
                            <div style={styles.detailRow}>
                              <strong>Termination:</strong>
                              <span>
                                {contract.terminationClause.length > 40
                                  ? `${contract.terminationClause.substring(0, 40)}...`
                                  : contract.terminationClause}
                              </span>
                            </div>
                          )}
                          {contract.confidentialityClause && (
                            <div style={styles.detailRow}>
                              <strong>Confidentiality:</strong>
                              <span>
                                {contract.confidentialityClause.length > 40
                                  ? `${contract.confidentialityClause.substring(0, 40)}...`
                                  : contract.confidentialityClause}
                              </span>
                            </div>
                          )}
                          {contract.slaDetails && (
                            <div style={styles.detailRow}>
                              <strong>SLA:</strong>
                              <span>
                                {contract.slaDetails.length > 40
                                  ? `${contract.slaDetails.substring(0, 40)}...`
                                  : contract.slaDetails}
                              </span>
                            </div>
                          )}
                          {contract.governingLaw && (
                            <div style={styles.detailRow}>
                              <strong>Law:</strong>
                              <span>{contract.governingLaw}</span>
                            </div>
                          )}
                          {contract.fileName && (
                            <div style={styles.detailRow}>
                              <strong>File:</strong>
                              <span>{contract.fileName}</span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Actions Column */}
                      <td style={styles.td}>
                        <div style={styles.actionButtons}>
                          <button
                            style={styles.viewBtn}
                            onClick={() => handleView(contract)}
                            title="View Full Details"
                          >
                            👁️ View
                          </button>
                          <button
                            style={styles.editBtn}
                            onClick={() => handleEdit(contract)}
                            disabled={loading}
                            title="Edit Contract"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            style={styles.deleteBtn}
                            onClick={() => handleDelete(contract.id)}
                            disabled={loading}
                            title="Delete Contract"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Card View */}
        {viewMode === "card" && (
          <div style={styles.cardContainer}>
            {filteredContracts.length === 0 ? (
              <div style={styles.noDataCard}>
                {loading ? "Loading contracts..." : "No contracts found"}
              </div>
            ) : (
              <div style={styles.cardGrid}>
                {filteredContracts.map((contract) => (
                  <div key={contract.id} style={styles.contractCard}>
                    <div style={styles.cardHeader}>
                      <div style={styles.cardTitleSection}>
                        <h3 style={styles.cardTitle}>{contract.title}</h3>
                        <span style={styles.contractNumber}>#{contract.contractNumber}</span>
                      </div>
                      <span
                        style={{
                          ...styles.cardStatus,
                          backgroundColor: getStatusColor(contract.status),
                        }}
                      >
                        {contract.status}
                      </span>
                    </div>

                    <div style={styles.cardContent}>
                      <div style={styles.cardField}>
                        <span style={styles.cardLabel}>Project:</span>
                        <span>{contract.projectName || "N/A"}</span>
                      </div>
                      <div style={styles.cardField}>
                        <span style={styles.cardLabel}>Client:</span>
                        <span>{contract.clientBusinessName}</span>
                      </div>
                      <div style={styles.cardField}>
                        <span style={styles.cardLabel}>Contact Person:</span>
                        <span>{contract.clientContactPerson || "N/A"}</span>
                      </div>
                      <div style={styles.cardField}>
                        <span style={styles.cardLabel}>Contract Value:</span>
                        <span style={styles.contractValue}>
                          {formatCurrency(contract.contractValue, contract.currency)}
                        </span>
                      </div>
                      <div style={styles.cardField}>
                        <span style={styles.cardLabel}>Duration:</span>
                        <span>
                          {formatDate(contract.projectStartDate)} -{" "}
                          {formatDate(contract.projectEndDate)}
                        </span>
                      </div>
                      {contract.description && (
                        <div style={styles.cardDescription}>
                          {contract.description.length > 100
                            ? `${contract.description.substring(0, 100)}...`
                            : contract.description}
                        </div>
                      )}
                    </div>

                    <div style={styles.cardFooter}>
                      <div style={styles.cardActions}>
                        <button style={styles.cardViewBtn} onClick={() => handleView(contract)}>
                          View Details
                        </button>
                        <button style={styles.cardEditBtn} onClick={() => handleEdit(contract)}>
                          Edit
                        </button>
                        <button
                          style={styles.cardDeleteBtn}
                          onClick={() => handleDelete(contract.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Contract Form Modal */}
        {openForm && (
          <div style={styles.formOverlay}>
            <form style={styles.form} onSubmit={handleSubmit}>
              <div style={styles.formHeader}>
                <h3 style={styles.formTitle}>
                  {editing && editing.id ? "Edit Contract" : "Create New Contract"}
                </h3>
                <button type="button" style={styles.closeButton} onClick={() => setOpenForm(false)}>
                  ×
                </button>
              </div>

              <div style={styles.formContent}>
                {/* Basic Information Section */}
                <div style={styles.formSection}>
                  <h4 style={styles.sectionTitle}>Basic Information</h4>
                  <div style={styles.formGrid}>
                    <div style={styles.formField}>
                      <label style={styles.label}>
                        Contract Number *
                        {errors.contractNumber && (
                          <span style={styles.errorText}> - {errors.contractNumber}</span>
                        )}
                      </label>
                      <input
                        style={{
                          ...styles.input,
                          borderColor: errors.contractNumber ? "#ff4444" : "#ddd",
                        }}
                        type="text"
                        placeholder="e.g., CT-2024-001"
                        value={formData.contractNumber}
                        onChange={(e) =>
                          setFormData({ ...formData, contractNumber: e.target.value })
                        }
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>
                        Contract Title *
                        {errors.title && <span style={styles.errorText}> - {errors.title}</span>}
                      </label>
                      <input
                        style={{
                          ...styles.input,
                          borderColor: errors.title ? "#ff4444" : "#ddd",
                        }}
                        type="text"
                        placeholder="e.g., Website Development Agreement"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Status</label>
                      <select
                        style={styles.input}
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      >
                        {statusOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div style={styles.formField}>
                    <label style={styles.label}>Description</label>
                    <textarea
                      style={styles.textarea}
                      placeholder="Contract description and scope..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows="3"
                    />
                  </div>
                </div>

                {/* Client Information Section - Updated with Dropdown */}
                <div style={styles.formSection}>
                  <h4 style={styles.sectionTitle}>Client Information</h4>
                  <div style={styles.formGrid}>
                    <div style={styles.formField}>
                      <label style={styles.label}>
                        Select Client
                        {clientLoading && <span style={styles.loadingText}> (Loading...)</span>}
                      </label>
                      <select
                        style={styles.input}
                        value={formData.client?.id || ""}
                        onChange={(e) => handleClientChange(e.target.value)}
                        disabled={clientLoading}
                      >
                        <option value="">Select a client</option>
                        {clients.map((client) => (
                          <option key={client.id} value={client.id}>
                            {client.businessName || client.companyName}
                            {client.contactPerson && ` - ${client.contactPerson}`}
                          </option>
                        ))}
                      </select>
                      <small style={styles.helperText}>
                        Select a client to auto-fill business name and contact person
                      </small>
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>
                        Client Business Name *
                        {errors.clientBusinessName && (
                          <span style={styles.errorText}> - {errors.clientBusinessName}</span>
                        )}
                      </label>
                      <input
                        style={{
                          ...styles.input,
                          borderColor: errors.clientBusinessName ? "#ff4444" : "#ddd",
                        }}
                        type="text"
                        placeholder="Client company name"
                        value={formData.clientBusinessName}
                        onChange={(e) =>
                          setFormData({ ...formData, clientBusinessName: e.target.value })
                        }
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Contact Person</label>
                      <input
                        style={styles.input}
                        type="text"
                        placeholder="Primary contact person"
                        value={formData.clientContactPerson}
                        onChange={(e) =>
                          setFormData({ ...formData, clientContactPerson: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Project Information Section */}
                <div style={styles.formSection}>
                  <h4 style={styles.sectionTitle}>Project Information</h4>
                  <div style={styles.formGrid}>
                    <div style={styles.formField}>
                      <label style={styles.label}>
                        Project Name *
                        {errors.projectName && (
                          <span style={styles.errorText}> - {errors.projectName}</span>
                        )}
                      </label>
                      <input
                        style={{
                          ...styles.input,
                          borderColor: errors.projectName ? "#ff4444" : "#ddd",
                        }}
                        type="text"
                        placeholder="e.g., E-commerce Platform Development"
                        value={formData.projectName}
                        onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Project Manager</label>
                      <input
                        style={styles.input}
                        type="text"
                        placeholder="Project manager name"
                        value={formData.projectManager}
                        onChange={(e) =>
                          setFormData({ ...formData, projectManager: e.target.value })
                        }
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Project Start Date</label>
                      <input
                        style={styles.input}
                        type="date"
                        value={formData.projectStartDate}
                        onChange={(e) =>
                          setFormData({ ...formData, projectStartDate: e.target.value })
                        }
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>
                        Project End Date
                        {errors.projectEndDate && (
                          <span style={styles.errorText}> - {errors.projectEndDate}</span>
                        )}
                      </label>
                      <input
                        style={{
                          ...styles.input,
                          borderColor: errors.projectEndDate ? "#ff4444" : "#ddd",
                        }}
                        type="date"
                        value={formData.projectEndDate}
                        onChange={(e) =>
                          setFormData({ ...formData, projectEndDate: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* Financial Information Section */}
                <div style={styles.formSection}>
                  <h4 style={styles.sectionTitle}>Financial Information</h4>
                  <div style={styles.formGrid}>
                    <div style={styles.formField}>
                      <label style={styles.label}>
                        Contract Value
                        {errors.contractValue && (
                          <span style={styles.errorText}> - {errors.contractValue}</span>
                        )}
                      </label>
                      <input
                        style={{
                          ...styles.input,
                          borderColor: errors.contractValue ? "#ff4444" : "#ddd",
                        }}
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.contractValue}
                        onChange={(e) =>
                          setFormData({ ...formData, contractValue: e.target.value })
                        }
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Currency</label>
                      <select
                        style={styles.input}
                        value={formData.currency}
                        onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      >
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                        <option value="INR">INR (₹)</option>
                      </select>
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Payment Terms</label>
                      <input
                        style={styles.input}
                        type="text"
                        placeholder="e.g., Net 30, 50% advance"
                        value={formData.paymentTerms}
                        onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Billing Cycle</label>
                      <select
                        style={styles.input}
                        value={formData.billingCycle}
                        onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value })}
                      >
                        <option value="">Select billing cycle</option>
                        <option value="MONTHLY">Monthly</option>
                        <option value="QUARTERLY">Quarterly</option>
                        <option value="ANNUALLY">Annually</option>
                        <option value="ONE_TIME">One Time</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Contract Dates Section */}
                <div style={styles.formSection}>
                  <h4 style={styles.sectionTitle}>Contract Dates</h4>
                  <div style={styles.formGrid}>
                    <div style={styles.formField}>
                      <label style={styles.label}>Signed Date</label>
                      <input
                        style={styles.input}
                        type="date"
                        value={formData.signedDate}
                        onChange={(e) => setFormData({ ...formData, signedDate: e.target.value })}
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>
                        Expiry Date
                        {errors.expiryDate && (
                          <span style={styles.errorText}> - {errors.expiryDate}</span>
                        )}
                      </label>
                      <input
                        style={{
                          ...styles.input,
                          borderColor: errors.expiryDate ? "#ff4444" : "#ddd",
                        }}
                        type="date"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Renewal Terms</label>
                      <input
                        style={styles.input}
                        type="text"
                        placeholder="e.g., Auto-renew 1 year"
                        value={formData.renewalTerms}
                        onChange={(e) => setFormData({ ...formData, renewalTerms: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Legal Clauses Section */}
                <div style={styles.formSection}>
                  <h4 style={styles.sectionTitle}>Legal Clauses</h4>
                  <div style={styles.formGrid}>
                    <div style={styles.formField}>
                      <label style={styles.label}>Termination Clause</label>
                      <textarea
                        style={styles.textarea}
                        placeholder="Terms and conditions for contract termination..."
                        value={formData.terminationClause}
                        onChange={(e) =>
                          setFormData({ ...formData, terminationClause: e.target.value })
                        }
                        rows="2"
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Confidentiality Clause</label>
                      <textarea
                        style={styles.textarea}
                        placeholder="Confidentiality and NDA terms..."
                        value={formData.confidentialityClause}
                        onChange={(e) =>
                          setFormData({ ...formData, confidentialityClause: e.target.value })
                        }
                        rows="2"
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>SLA Details</label>
                      <textarea
                        style={styles.textarea}
                        placeholder="Service Level Agreement details..."
                        value={formData.slaDetails}
                        onChange={(e) => setFormData({ ...formData, slaDetails: e.target.value })}
                        rows="2"
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>Governing Law</label>
                      <input
                        style={styles.input}
                        type="text"
                        placeholder="e.g., Laws of the State of California"
                        value={formData.governingLaw}
                        onChange={(e) => setFormData({ ...formData, governingLaw: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* File Information Section */}
                <div style={styles.formSection}>
                  <h4 style={styles.sectionTitle}>File Information</h4>
                  <div style={styles.formGrid}>
                    <div style={styles.formField}>
                      <label style={styles.label}>File Name</label>
                      <input
                        style={styles.input}
                        type="text"
                        placeholder="Contract document file name"
                        value={formData.fileName}
                        onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
                      />
                    </div>

                    <div style={styles.formField}>
                      <label style={styles.label}>File Path</label>
                      <input
                        style={styles.input}
                        type="text"
                        placeholder="/contracts/filename.pdf"
                        value={formData.filePath}
                        onChange={(e) => setFormData({ ...formData, filePath: e.target.value })}
                      />
                    </div>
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
                  {loading
                    ? "Saving..."
                    : editing && editing.id
                    ? "Update Contract"
                    : "Create Contract"}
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
    gap: "15px",
  },
  viewToggle: {
    display: "flex",
    backgroundColor: "#f1f3f4",
    borderRadius: "6px",
    padding: "4px",
  },
  viewToggleBtn: {
    padding: "8px 16px",
    border: "none",
    backgroundColor: "transparent",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    transition: "all 0.2s ease",
  },
  viewToggleActive: {
    backgroundColor: "white",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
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
    minWidth: "300px",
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
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  },
  th: {
    backgroundColor: "#1a73e8",
    color: "white",
    padding: "12px 8px",
    textAlign: "left",
    fontWeight: "600",
    fontSize: "14px",
    borderBottom: "2px solid #e0e0e0",
  },
  td: {
    padding: "12px 8px",
    borderBottom: "1px solid #f0f0f0",
    fontSize: "14px",
    color: "#333",
    textAlign: "left",
    verticalAlign: "top",
  },
  tableRow: {
    transition: "background-color 0.2s ease",
  },
  detailSection: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "8px",
    lineHeight: "1.4",
  },
  contractNumber: {
    color: "#1a73e8",
    fontWeight: "700",
    fontSize: "14px",
  },
  contractTitle: {
    color: "#202124",
    fontWeight: "600",
    fontSize: "13px",
    lineHeight: "1.3",
  },
  contractDescription: {
    fontSize: "12px",
    color: "#5f6368",
    fontStyle: "italic",
    lineHeight: "1.3",
  },
  contractValue: {
    fontWeight: "600",
    color: "#34a853",
    fontSize: "13px",
  },
  statusTag: {
    padding: "4px 8px",
    borderRadius: "12px",
    color: "white",
    fontSize: "11px",
    fontWeight: "600",
    display: "inline-block",
    textTransform: "uppercase",
  },
  actionButtons: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  viewBtn: {
    padding: "8px 12px",
    backgroundColor: "#1a73e8",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    transition: "all 0.2s ease",
    width: "100%",
  },
  editBtn: {
    padding: "8px 12px",
    backgroundColor: "#f9ab00",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    transition: "all 0.2s ease",
    width: "100%",
  },
  deleteBtn: {
    padding: "8px 12px",
    backgroundColor: "#ea4335",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
    transition: "all 0.2s ease",
    width: "100%",
  },
  // Card View Styles
  cardContainer: {
    padding: "20px 0",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
    gap: "20px",
  },
  contractCard: {
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    border: "1px solid #e0e0e0",
    overflow: "hidden",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  noDataCard: {
    backgroundColor: "white",
    borderRadius: "8px",
    padding: "40px",
    textAlign: "center",
    color: "#5f6368",
    fontSize: "16px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "20px",
    borderBottom: "1px solid #f0f0f0",
    backgroundColor: "#f8f9fa",
  },
  cardTitleSection: {
    flex: 1,
  },
  cardTitle: {
    margin: "0 0 4px 0",
    fontSize: "18px",
    fontWeight: "600",
    color: "#202124",
  },
  cardStatus: {
    padding: "4px 12px",
    borderRadius: "20px",
    color: "white",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  cardContent: {
    padding: "20px",
  },
  cardField: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
    fontSize: "14px",
  },
  cardLabel: {
    fontWeight: "600",
    color: "#5f6368",
  },
  cardDescription: {
    marginTop: "12px",
    padding: "12px",
    backgroundColor: "#f8f9fa",
    borderRadius: "6px",
    fontSize: "13px",
    color: "#5f6368",
    fontStyle: "italic",
  },
  cardFooter: {
    padding: "15px 20px",
    backgroundColor: "#f8f9fa",
    borderTop: "1px solid #f0f0f0",
  },
  cardActions: {
    display: "flex",
    gap: "8px",
  },
  cardViewBtn: {
    flex: 1,
    padding: "8px 12px",
    backgroundColor: "#1a73e8",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
  },
  cardEditBtn: {
    padding: "8px 12px",
    backgroundColor: "#f9ab00",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
  },
  cardDeleteBtn: {
    padding: "8px 12px",
    backgroundColor: "#ea4335",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "600",
  },
  // Form Styles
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
    maxWidth: "900px",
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
    maxHeight: "calc(90vh - 140px)",
  },
  formSection: {
    marginBottom: "30px",
    paddingBottom: "20px",
    borderBottom: "1px solid #f0f0f0",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#202124",
    margin: "0 0 16px 0",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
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
  textarea: {
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
    transition: "border-color 0.2s ease",
    backgroundColor: "#fff",
    resize: "vertical",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  errorText: {
    color: "#ea4335",
    fontWeight: "500",
    fontSize: "12px",
  },
  loadingText: {
    color: "#1a73e8",
    fontSize: "12px",
    fontStyle: "italic",
  },
  helperText: {
    color: "#5f6368",
    fontSize: "12px",
    fontStyle: "italic",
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

styles.contractCard = {
  ...styles.contractCard,
  ":hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
};

styles.tableRow = {
  ...styles.tableRow,
  ":hover": {
    backgroundColor: "#f8f9fa",
  },
};

styles.viewBtn = {
  ...styles.viewBtn,
  ":hover": {
    backgroundColor: "#1557b0",
    transform: "translateY(-1px)",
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

export default ContractManagementPage;
