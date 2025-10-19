import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";

import { getClients, addClient, updateClient, deleteClient } from "../service/clientService";
import { getInvoices, addInvoice, updateInvoice, deleteInvoice } from "../service/invoiceService";

// ===== ENUMS =====
const COMPANY_SIZES = [
  { value: "SME", label: "SME" },
  { value: "LARGE", label: "Large" },
  { value: "STARTUP", label: "Startup" },
];

const CONTRACT_TYPES = [
  { value: "MONTHLY_RETAINER", label: "Monthly Retainer" },
  { value: "FIXED", label: "Fixed" },
  { value: "PROJECT_BASED", label: "Project Based" },
];

const CLIENT_STATUS = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
];

const CURRENCIES = [
  { value: "INR", label: "INR" },
  { value: "USD", label: "USD" },
];

const INVOICE_STATUS = [
  { value: "DRAFT", label: "Draft" },
  { value: "SENT", label: "Sent" },
  { value: "PAID", label: "Paid" },
  { value: "OVERDUE", label: "Overdue" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "PARTIALLY_PAID", label: "Partially Paid" },
];

const PAYMENT_METHODS = [
  { value: "BANK_TRANSFER", label: "Bank Transfer" },
  { value: "CREDIT_CARD", label: "Credit Card" },
  { value: "DEBIT_CARD", label: "Debit Card" },
  { value: "UPI", label: "UPI" },
  { value: "CASH", label: "Cash" },
  { value: "CHEQUE", label: "Cheque" },
  { value: "PAYPAL", label: "PayPal" },
  { value: "OTHER", label: "Other" },
];

const SERVICE_TYPES = [
  { value: "SOCIAL_MEDIA_MARKETING", label: "Social Media Marketing" },
  { value: "SEO", label: "SEO" },
  { value: "PPC", label: "PPC" },
  { value: "CONTENT_MARKETING", label: "Content Marketing" },
  { value: "EMAIL_MARKETING", label: "Email Marketing" },
  { value: "WEB_DEVELOPMENT", label: "Web Development" },
  { value: "GRAPHIC_DESIGN", label: "Graphic Design" },
  { value: "VIDEO_PRODUCTION", label: "Video Production" },
  { value: "STRATEGY_CONSULTING", label: "Strategy Consulting" },
];

const TAX_RATES = [
  { value: "0", label: "0% - No Tax" },
  { value: "5", label: "5% - GST" },
  { value: "12", label: "12% - GST" },
  { value: "18", label: "18% - GST" },
  { value: "28", label: "28% - GST" },
];

// Global styles for animations
const globalStyles = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;

// Inject global styles
const styleSheet = document.createElement("style");
styleSheet.innerText = globalStyles;
document.head.appendChild(styleSheet);

const CRMManagementPage = () => {
  // === CLIENTS STATE ===
  const [clients, setClients] = useState([]);
  const [clientFormOpen, setClientFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [clientFormData, setClientFormData] = useState({
    clientId: "",
    businessName: "",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    industry: "",
    companySize: "",
    servicesOpted: "",
    monthlyBudget: "",
    campaignStartDateTime: "",
    contractType: "",
    status: "",
    assignedManager: "",
    gstNumber: "",
    leadSource: "",
    targetAudience: "",
    kpis: "",
    paymentTerms: "",
    businessCategory: "",
    currency: "",
    notes: "",
    online: false,
    deleted: false,
  });

  // === FORM VALIDATION STATE ===
  const [clientFormErrors, setClientFormErrors] = useState({
    clientId: "",
    businessName: "",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    monthlyBudget: "",
    campaignStartDateTime: "",
    status: "",
    gstNumber: "",
  });

  // === INVOICES STATE ===
  const [invoices, setInvoices] = useState([]);
  const [invoiceFormOpen, setInvoiceFormOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [invoiceFormData, setInvoiceFormData] = useState({
    id: "",
    invoiceNumber: "",
    serviceType: "",
    campaignName: "",
    billingPeriodStart: "",
    billingPeriodEnd: "",
    retainerFee: "",
    adSpend: "",
    platformCharges: "",
    taxAmount: "",
    discount: "",
    totalAmount: "",
    paidAmount: "",
    dueAmount: "",
    issueDate: "",
    dueDate: "",
    status: "",
    paymentDate: "",
    paymentMethod: "",
    paymentReference: "",
    contactPerson: "",
    remarks: "",
    notes: "",
    clientId: "",
    items: [],
  });

  // === INVOICE FORM VALIDATION STATE ===
  const [invoiceFormErrors, setInvoiceFormErrors] = useState({
    invoiceNumber: "",
    clientId: "",
    serviceType: "",
    issueDate: "",
    dueDate: "",
    billingPeriodStart: "",
    billingPeriodEnd: "",
    retainerFee: "",
    adSpend: "",
    platformCharges: "",
    taxAmount: "",
    discount: "",
    totalAmount: "",
    paidAmount: "",
    status: "",
  });

  // === NOTIFICATION STATE ===
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // === DELETE CONFIRMATION MODAL ===
  const [deleteModal, setDeleteModal] = useState({
    show: false,
    type: "", // 'client' or 'invoice'
    id: null,
    name: "",
  });

  // === FETCH DATA ===
  const fetchClients = async () => {
    try {
      const response = await getClients();
      const clientsData = response.data || [];
      setClients(clientsData);
    } catch (error) {
      console.error("Error fetching clients:", error);
      setClients([]);
    }
  };

  const fetchInvoices = async () => {
    try {
      const response = await getInvoices();
      const invoicesData = response.data || [];
      setInvoices(invoicesData);
    } catch (error) {
      console.error("Error fetching invoices:", error);
      setInvoices([]);
    }
  };

  useEffect(() => {
    fetchClients();
    fetchInvoices();
  }, []);

  // ===== CLIENT VALIDATION FUNCTIONS =====

  // Required fields validation
  const validateClientRequiredFields = () => {
    const requiredFields = ["businessName", "contactPerson", "email", "status"];
    const errors = {};

    requiredFields.forEach((field) => {
      if (!clientFormData[field] || clientFormData[field].toString().trim() === "") {
        const fieldName = field
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase());
        errors[field] = `${fieldName} is required`;
      }
    });

    return errors;
  };

  // Client ID validation
  const validateClientId = (clientId) => {
    if (!clientId) return { isValid: true, message: "" };
    if (clientId.length < 3 || clientId.length > 50) {
      return {
        isValid: false,
        message: "Client ID must be between 3 and 50 characters",
      };
    }
    if (!/^[a-zA-Z0-9\-_]+$/.test(clientId)) {
      return {
        isValid: false,
        message: "Client ID can only contain letters, numbers, hyphens, and underscores",
      };
    }
    return { isValid: true, message: "" };
  };

  // Email validation
  const validateEmail = (email) => {
    if (!email) return { isValid: true, message: "" };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        isValid: false,
        message: "Please enter a valid email address",
      };
    }
    return { isValid: true, message: "" };
  };

  // Phone validation (strict Indian format)
  const validatePhoneNumber = (phone) => {
    if (!phone) return { isValid: true, message: "" };
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 10 && /^[6-9]/.test(cleaned)) {
      return { isValid: true, message: "" };
    }
    return {
      isValid: false,
      message: "Please enter a valid 10-digit Indian phone number starting with 6-9",
    };
  };

  // Website URL validation
  const validateWebsite = (website) => {
    if (!website) return { isValid: true, message: "" };
    try {
      new URL(website.startsWith("http") ? website : `https://${website}`);
      return { isValid: true, message: "" };
    } catch {
      return {
        isValid: false,
        message: "Please enter a valid website URL (e.g., https://example.com)",
      };
    }
  };

  // Budget validation
  const validateBudget = (budget) => {
    if (!budget) return { isValid: true, message: "" };
    const num = parseFloat(budget);
    if (isNaN(num) || num < 0) {
      return {
        isValid: false,
        message: "Please enter a valid budget amount (positive number)",
      };
    }
    return { isValid: true, message: "" };
  };

  // Date validation
  const validateDate = (dateString, fieldName = "") => {
    if (!dateString) return { isValid: true, message: "" };
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return {
        isValid: false,
        message: "Please enter a valid date and time",
      };
    }

    // For campaign start date, it shouldn't be in future
    if (fieldName === "campaignStartDateTime" && date > new Date()) {
      return {
        isValid: false,
        message: "Campaign start date cannot be in the future",
      };
    }

    return { isValid: true, message: "" };
  };

  // GST NUMBER VALIDATION
  const validateGSTNumber = (gstNumber) => {
    if (!gstNumber) return { isValid: true, message: "" };

    const cleanedGST = gstNumber.replace(/\s/g, "").toUpperCase();
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;

    if (!gstRegex.test(cleanedGST)) {
      return {
        isValid: false,
        message: "Invalid GST format. Should be 15 characters: 07ABCDE1234F1Z5",
      };
    }

    return { isValid: true, message: "" };
  };

  // ===== INVOICE VALIDATION FUNCTIONS =====

  // Invoice Number Validation
  const validateInvoiceNumber = (invoiceNumber) => {
    if (!invoiceNumber || invoiceNumber.trim() === "") {
      return { isValid: false, message: "Invoice Number is required" };
    }

    if (invoiceNumber.length < 3 || invoiceNumber.length > 50) {
      return {
        isValid: false,
        message: "Invoice Number must be between 3 and 50 characters",
      };
    }

    if (!/^[a-zA-Z0-9\-_/]+$/.test(invoiceNumber)) {
      return {
        isValid: false,
        message:
          "Invoice Number can only contain letters, numbers, hyphens, underscores, and slashes",
      };
    }

    // Check for duplicates (excluding current invoice being edited)
    const isDuplicate = invoices.some(
      (inv) => inv.invoiceNumber === invoiceNumber && inv.id !== (editingInvoice?.id || "")
    );

    if (isDuplicate) {
      return {
        isValid: false,
        message: "Invoice Number already exists",
      };
    }

    return { isValid: true, message: "" };
  };

  // Amount Validation
  const validateAmount = (amount, fieldName = "Amount") => {
    if (!amount && amount !== 0) return { isValid: true, message: "" };

    const num = parseFloat(amount);
    if (isNaN(num)) {
      return {
        isValid: false,
        message: `Please enter a valid ${fieldName} (number)`,
      };
    }

    if (num < 0) {
      return {
        isValid: false,
        message: `${fieldName} cannot be negative`,
      };
    }

    if (num > 100000000) {
      // 100 million limit
      return {
        isValid: false,
        message: `${fieldName} is too large`,
      };
    }

    return { isValid: true, message: "" };
  };

  // Date Range Validation
  const validateDateRange = (startDate, endDate, fieldName = "Billing Period") => {
    if (!startDate || !endDate) return { isValid: true, message: "" };

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > end) {
      return {
        isValid: false,
        message: `${fieldName} start date cannot be after end date`,
      };
    }

    return { isValid: true, message: "" };
  };

  // Payment Date Validation
  const validatePaymentDate = (paymentDate, issueDate, status) => {
    if (!paymentDate || status !== "PAID") return { isValid: true, message: "" };

    const payment = new Date(paymentDate);
    const issue = new Date(issueDate);

    if (payment < issue) {
      return {
        isValid: false,
        message: "Payment date cannot be before issue date",
      };
    }

    return { isValid: true, message: "" };
  };

  // Due Date Validation
  const validateDueDate = (dueDate, issueDate) => {
    if (!dueDate || !issueDate) return { isValid: true, message: "" };

    const due = new Date(dueDate);
    const issue = new Date(issueDate);

    if (due <= issue) {
      return {
        isValid: false,
        message: "Due date must be after issue date",
      };
    }

    return { isValid: true, message: "" };
  };

  // Paid Amount Validation
  const validatePaidAmount = (paidAmount, totalAmount, status) => {
    if (!paidAmount && paidAmount !== 0) return { isValid: true, message: "" };

    const paid = parseFloat(paidAmount) || 0;
    const total = parseFloat(totalAmount) || 0;

    if (paid < 0) {
      return {
        isValid: false,
        message: "Paid amount cannot be negative",
      };
    }

    if (paid > total) {
      return {
        isValid: false,
        message: "Paid amount cannot exceed total amount",
      };
    }

    if (status === "PAID" && paid !== total) {
      return {
        isValid: false,
        message: "For PAID status, paid amount must equal total amount",
      };
    }

    if (status === "PARTIALLY_PAID" && (paid === 0 || paid >= total)) {
      return {
        isValid: false,
        message: "For PARTIALLY_PAID status, paid amount must be between 0 and total amount",
      };
    }

    return { isValid: true, message: "" };
  };

  // === COMPREHENSIVE FORM VALIDATION HANDLERS ===

  const validateClientForm = () => {
    const errors = {
      clientId: "",
      businessName: "",
      contactPerson: "",
      email: "",
      phone: "",
      website: "",
      monthlyBudget: "",
      campaignStartDateTime: "",
      status: "",
      gstNumber: "",
    };

    // Required fields validation
    const requiredErrors = validateClientRequiredFields();
    Object.assign(errors, requiredErrors);

    // Client ID validation
    const clientIdValidation = validateClientId(clientFormData.clientId);
    if (!clientIdValidation.isValid) {
      errors.clientId = clientIdValidation.message;
    }

    // Email validation
    const emailValidation = validateEmail(clientFormData.email);
    if (!emailValidation.isValid) {
      errors.email = emailValidation.message;
    }

    // Phone validation
    const phoneValidation = validatePhoneNumber(clientFormData.phone);
    if (!phoneValidation.isValid) {
      errors.phone = phoneValidation.message;
    }

    // Website validation
    const websiteValidation = validateWebsite(clientFormData.website);
    if (!websiteValidation.isValid) {
      errors.website = websiteValidation.message;
    }

    // Budget validation
    const budgetValidation = validateBudget(clientFormData.monthlyBudget);
    if (!budgetValidation.isValid) {
      errors.monthlyBudget = budgetValidation.message;
    }

    // Date validation
    const dateValidation = validateDate(
      clientFormData.campaignStartDateTime,
      "campaignStartDateTime"
    );
    if (!dateValidation.isValid) {
      errors.campaignStartDateTime = dateValidation.message;
    }

    // GST Validation
    const gstValidation = validateGSTNumber(clientFormData.gstNumber);
    if (!gstValidation.isValid) {
      errors.gstNumber = gstValidation.message;
    }

    setClientFormErrors(errors);

    // Check if any errors exist
    return !Object.values(errors).some((error) => error !== "");
  };

  const validateInvoiceForm = () => {
    const errors = {
      invoiceNumber: "",
      clientId: "",
      serviceType: "",
      issueDate: "",
      dueDate: "",
      billingPeriodStart: "",
      billingPeriodEnd: "",
      retainerFee: "",
      adSpend: "",
      platformCharges: "",
      taxAmount: "",
      discount: "",
      totalAmount: "",
      paidAmount: "",
      status: "",
    };

    // Required fields validation
    if (!invoiceFormData.invoiceNumber?.trim()) {
      errors.invoiceNumber = "Invoice Number is required";
    }
    if (!invoiceFormData.clientId) {
      errors.clientId = "Client is required";
    }
    if (!invoiceFormData.serviceType) {
      errors.serviceType = "Service Type is required";
    }
    if (!invoiceFormData.issueDate) {
      errors.issueDate = "Issue Date is required";
    }
    if (!invoiceFormData.dueDate) {
      errors.dueDate = "Due Date is required";
    }
    if (!invoiceFormData.status) {
      errors.status = "Status is required";
    }

    // Invoice Number validation
    const invoiceNumberValidation = validateInvoiceNumber(invoiceFormData.invoiceNumber);
    if (!invoiceNumberValidation.isValid) {
      errors.invoiceNumber = invoiceNumberValidation.message;
    }

    // Amount validations
    const retainerFeeValidation = validateAmount(invoiceFormData.retainerFee, "Retainer Fee");
    if (!retainerFeeValidation.isValid) {
      errors.retainerFee = retainerFeeValidation.message;
    }

    const adSpendValidation = validateAmount(invoiceFormData.adSpend, "Ad Spend");
    if (!adSpendValidation.isValid) {
      errors.adSpend = adSpendValidation.message;
    }

    const platformChargesValidation = validateAmount(
      invoiceFormData.platformCharges,
      "Platform Charges"
    );
    if (!platformChargesValidation.isValid) {
      errors.platformCharges = platformChargesValidation.message;
    }

    const taxAmountValidation = validateAmount(invoiceFormData.taxAmount, "Tax Amount");
    if (!taxAmountValidation.isValid) {
      errors.taxAmount = taxAmountValidation.message;
    }

    const discountValidation = validateAmount(invoiceFormData.discount, "Discount");
    if (!discountValidation.isValid) {
      errors.discount = discountValidation.message;
    }

    const paidAmountValidation = validatePaidAmount(
      invoiceFormData.paidAmount,
      invoiceFormData.totalAmount,
      invoiceFormData.status
    );
    if (!paidAmountValidation.isValid) {
      errors.paidAmount = paidAmountValidation.message;
    }

    // Date validations
    const dueDateValidation = validateDueDate(invoiceFormData.dueDate, invoiceFormData.issueDate);
    if (!dueDateValidation.isValid) {
      errors.dueDate = dueDateValidation.message;
    }

    const billingPeriodValidation = validateDateRange(
      invoiceFormData.billingPeriodStart,
      invoiceFormData.billingPeriodEnd,
      "Billing Period"
    );
    if (!billingPeriodValidation.isValid) {
      errors.billingPeriodStart = billingPeriodValidation.message;
      errors.billingPeriodEnd = billingPeriodValidation.message;
    }

    const paymentDateValidation = validatePaymentDate(
      invoiceFormData.paymentDate,
      invoiceFormData.issueDate,
      invoiceFormData.status
    );
    if (!paymentDateValidation.isValid && invoiceFormData.paymentDate) {
      // Only show error if payment date is provided
      errors.paymentDate = paymentDateValidation.message;
    }

    setInvoiceFormErrors(errors);

    // Check if any errors exist
    return !Object.values(errors).some((error) => error !== "");
  };

  // === NOTIFICATION HANDLER ===
  const showNotification = (message, type = "success") => {
    setNotification({
      show: true,
      message,
      type,
    });

    setTimeout(() => {
      setNotification({
        show: false,
        message: "",
        type: "success",
      });
    }, 4000);
  };

  // === DELETE CONFIRMATION HANDLERS ===
  const showDeleteConfirmation = (type, id, name) => {
    setDeleteModal({
      show: true,
      type,
      id,
      name,
    });
  };

  const hideDeleteConfirmation = () => {
    setDeleteModal({
      show: false,
      type: "",
      id: null,
      name: "",
    });
  };

  const handleConfirmDelete = async () => {
    const { type, id, name } = deleteModal;

    try {
      if (type === "client") {
        await deleteClient(id);
        showNotification(`Client "${name}" deleted successfully! 🗑️`, "success");
        fetchClients();
      } else if (type === "invoice") {
        await deleteInvoice(id);
        showNotification(`Invoice "${name}" deleted successfully! 🗑️`, "success");
        fetchInvoices();
      }
    } catch (error) {
      console.error(`Error deleting ${type}:`, error);
      showNotification(`Error deleting ${type}. Please try again.`, "error");
    } finally {
      hideDeleteConfirmation();
    }
  };

  // === CLIENT HANDLERS ===
  const handleClientAdd = () => {
    setEditingClient(null);
    setClientFormErrors({
      clientId: "",
      businessName: "",
      contactPerson: "",
      email: "",
      phone: "",
      website: "",
      monthlyBudget: "",
      campaignStartDateTime: "",
      status: "",
      gstNumber: "",
    });
    setClientFormData({
      clientId: "",
      businessName: "",
      contactPerson: "",
      email: "",
      phone: "",
      website: "",
      industry: "",
      companySize: "",
      servicesOpted: "",
      monthlyBudget: "",
      campaignStartDateTime: "",
      contractType: "",
      status: "",
      assignedManager: "",
      gstNumber: "",
      leadSource: "",
      targetAudience: "",
      kpis: "",
      paymentTerms: "",
      businessCategory: "",
      currency: "",
      notes: "",
      online: false,
      deleted: false,
    });
    setClientFormOpen(true);
  };

  const handleClientEdit = (c) => {
    setEditingClient(c);
    setClientFormErrors({
      clientId: "",
      businessName: "",
      contactPerson: "",
      email: "",
      phone: "",
      website: "",
      monthlyBudget: "",
      campaignStartDateTime: "",
      status: "",
      gstNumber: "",
    });
    setClientFormData({
      ...c,
      campaignStartDateTime: c.campaignStartDateTime ? c.campaignStartDateTime.slice(0, 16) : "",
    });
    setClientFormOpen(true);
  };

  const handleClientSubmit = async (e) => {
    e.preventDefault();

    console.log("🟡 Starting client form submission...");

    // Validate form before submission
    if (!validateClientForm()) {
      console.log("❌ Client form validation failed:", clientFormErrors);
      showNotification("Please fix the validation errors before submitting.", "error");
      return;
    }

    try {
      // Clean the payload before sending
      const payload = Object.fromEntries(
        Object.entries(clientFormData).map(([key, value]) => [key, value === "" ? null : value])
      );

      // Convert string numbers to actual numbers
      if (payload.monthlyBudget) {
        payload.monthlyBudget = parseFloat(payload.monthlyBudget);
      }

      console.log("📦 Submitting client payload:", payload);

      if (editingClient) {
        await updateClient(editingClient.id, payload);
        showNotification("Client updated successfully! ✨", "success");
      } else {
        await addClient(payload);
        showNotification("Client added successfully! 🎉", "success");
      }
      setClientFormOpen(false);
      fetchClients();
    } catch (error) {
      console.error("❌ Error saving client:", error);

      let errorMessage = "Error saving client. Please try again.";

      if (error.message?.includes("FORBIDDEN")) {
        errorMessage = "Access denied. Please check your permissions.";
      } else if (error.message?.includes("BAD_REQUEST")) {
        errorMessage = "Invalid data sent to server. Please check your input.";
      } else if (
        error.message?.includes("NETWORK_ERROR") ||
        error.message?.includes("CONNECTION_REFUSED")
      ) {
        errorMessage = "Cannot connect to server. Please check if backend is running on port 8082.";
      } else if (error.response?.status === 400) {
        errorMessage = "Server validation failed. Please check your data.";
      } else if (error.response?.status === 500) {
        errorMessage = "Server error. Please try again later.";
      } else if (error.code === "ERR_NETWORK") {
        errorMessage = "Network error. Please check your internet connection and backend server.";
      }

      showNotification(errorMessage, "error");
    }
  };

  const handleClientDelete = (id, name) => {
    showDeleteConfirmation("client", id, name);
  };

  // === ENHANCED FIELD CHANGE HANDLER WITH REAL-TIME VALIDATION ===
  const handleClientFieldChange = (fieldName, value) => {
    setClientFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    // Real-time validation with debounce
    setTimeout(() => {
      const errors = { ...clientFormErrors };

      switch (fieldName) {
        case "clientId":
          const clientIdValidation = validateClientId(value);
          errors.clientId = clientIdValidation.message;
          break;

        case "businessName":
          if (!value || value.trim() === "") {
            errors.businessName = "Business Name is required";
          } else {
            errors.businessName = "";
          }
          break;

        case "contactPerson":
          if (!value || value.trim() === "") {
            errors.contactPerson = "Contact Person is required";
          } else {
            errors.contactPerson = "";
          }
          break;

        case "email":
          const emailValidation = validateEmail(value);
          errors.email = emailValidation.message;
          break;

        case "phone":
          const phoneValidation = validatePhoneNumber(value);
          errors.phone = phoneValidation.message;
          break;

        case "website":
          const websiteValidation = validateWebsite(value);
          errors.website = websiteValidation.message;
          break;

        case "monthlyBudget":
          const budgetValidation = validateBudget(value);
          errors.monthlyBudget = budgetValidation.message;
          break;

        case "campaignStartDateTime":
          const dateValidation = validateDate(value, "campaignStartDateTime");
          errors.campaignStartDateTime = dateValidation.message;
          break;

        case "status":
          if (!value) {
            errors.status = "Status is required";
          } else {
            errors.status = "";
          }
          break;

        case "gstNumber":
          const gstValidation = validateGSTNumber(value);
          errors.gstNumber = gstValidation.message;
          break;

        default:
          break;
      }

      setClientFormErrors(errors);
    }, 300);
  };

  // === INVOICE HANDLERS ===
  const handleInvoiceAdd = () => {
    setEditingInvoice(null);
    setInvoiceFormErrors({
      invoiceNumber: "",
      clientId: "",
      serviceType: "",
      issueDate: "",
      dueDate: "",
      billingPeriodStart: "",
      billingPeriodEnd: "",
      retainerFee: "",
      adSpend: "",
      platformCharges: "",
      taxAmount: "",
      discount: "",
      totalAmount: "",
      paidAmount: "",
      status: "",
    });
    setInvoiceFormData({
      id: "",
      invoiceNumber: `INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(
        4,
        "0"
      )}`,
      serviceType: "",
      campaignName: "",
      billingPeriodStart: "",
      billingPeriodEnd: "",
      retainerFee: "0",
      adSpend: "0",
      platformCharges: "0",
      taxAmount: "0",
      discount: "0",
      totalAmount: "0",
      paidAmount: "0",
      dueAmount: "0",
      issueDate: new Date().toISOString().slice(0, 16),
      dueDate: "",
      status: "DRAFT",
      paymentDate: "",
      paymentMethod: "",
      paymentReference: "",
      contactPerson: "",
      remarks: "",
      notes: "",
      clientId: "",
      items: [],
    });
    setInvoiceFormOpen(true);
  };

  const handleInvoiceEdit = (i) => {
    setEditingInvoice(i);
    setInvoiceFormErrors({
      invoiceNumber: "",
      clientId: "",
      serviceType: "",
      issueDate: "",
      dueDate: "",
      billingPeriodStart: "",
      billingPeriodEnd: "",
      retainerFee: "",
      adSpend: "",
      platformCharges: "",
      taxAmount: "",
      discount: "",
      totalAmount: "",
      paidAmount: "",
      status: "",
    });
    setInvoiceFormData({
      ...i,
      clientId: i.client?.id || "",
      contactPerson: i.contactPerson || "",
      billingPeriodStart: i.billingPeriodStart ? i.billingPeriodStart.slice(0, 16) : "",
      billingPeriodEnd: i.billingPeriodEnd ? i.billingPeriodEnd.slice(0, 16) : "",
      issueDate: i.issueDate ? i.issueDate.slice(0, 16) : "",
      dueDate: i.dueDate ? i.dueDate.slice(0, 16) : "",
      paymentDate: i.paymentDate ? i.paymentDate.slice(0, 16) : "",
      retainerFee: i.retainerFee?.toString() || "0",
      adSpend: i.adSpend?.toString() || "0",
      platformCharges: i.platformCharges?.toString() || "0",
      taxAmount: i.taxAmount?.toString() || "0",
      discount: i.discount?.toString() || "0",
      totalAmount: i.totalAmount?.toString() || "0",
      paidAmount: i.paidAmount?.toString() || "0",
      dueAmount: i.dueAmount?.toString() || "0",
    });
    setInvoiceFormOpen(true);
  };

  const handleInvoiceFieldChange = (fieldName, value) => {
    setInvoiceFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    // Real-time validation with debounce
    setTimeout(() => {
      const errors = { ...invoiceFormErrors };

      switch (fieldName) {
        case "invoiceNumber":
          const invoiceNumberValidation = validateInvoiceNumber(value);
          errors.invoiceNumber = invoiceNumberValidation.message;
          break;

        case "clientId":
          if (!value) {
            errors.clientId = "Client is required";
          } else {
            errors.clientId = "";
          }
          break;

        case "serviceType":
          if (!value) {
            errors.serviceType = "Service Type is required";
          } else {
            errors.serviceType = "";
          }
          break;

        case "issueDate":
          if (!value) {
            errors.issueDate = "Issue Date is required";
          } else {
            errors.issueDate = "";
            // Revalidate due date when issue date changes
            const dueDateValidation = validateDueDate(invoiceFormData.dueDate, value);
            if (!dueDateValidation.isValid) {
              errors.dueDate = dueDateValidation.message;
            }
          }
          break;

        case "dueDate":
          if (!value) {
            errors.dueDate = "Due Date is required";
          } else {
            const dueDateValidation = validateDueDate(value, invoiceFormData.issueDate);
            errors.dueDate = dueDateValidation.message;
          }
          break;

        case "retainerFee":
          const retainerFeeValidation = validateAmount(value, "Retainer Fee");
          errors.retainerFee = retainerFeeValidation.message;
          break;

        case "adSpend":
          const adSpendValidation = validateAmount(value, "Ad Spend");
          errors.adSpend = adSpendValidation.message;
          break;

        case "platformCharges":
          const platformChargesValidation = validateAmount(value, "Platform Charges");
          errors.platformCharges = platformChargesValidation.message;
          break;

        case "taxAmount":
          const taxAmountValidation = validateAmount(value, "Tax Amount");
          errors.taxAmount = taxAmountValidation.message;
          break;

        case "discount":
          const discountValidation = validateAmount(value, "Discount");
          errors.discount = discountValidation.message;
          break;

        case "paidAmount":
          const paidAmountValidation = validatePaidAmount(
            value,
            invoiceFormData.totalAmount,
            invoiceFormData.status
          );
          errors.paidAmount = paidAmountValidation.message;
          break;

        case "status":
          if (!value) {
            errors.status = "Status is required";
          } else {
            errors.status = "";
            // Revalidate paid amount when status changes
            const paidAmountValidation = validatePaidAmount(
              invoiceFormData.paidAmount,
              invoiceFormData.totalAmount,
              value
            );
            if (!paidAmountValidation.isValid) {
              errors.paidAmount = paidAmountValidation.message;
            }
          }
          break;

        default:
          break;
      }

      setInvoiceFormErrors(errors);
    }, 300);
  };

  const handleInvoiceSubmit = async (e) => {
    e.preventDefault();

    console.log("🟡 Starting invoice form submission...");

    // Validate form before submission
    if (!validateInvoiceForm()) {
      console.log("❌ Invoice form validation failed:", invoiceFormErrors);
      showNotification("Please fix the validation errors before submitting.", "error");
      return;
    }

    try {
      // Clean the payload before sending
      const payload = {
        ...invoiceFormData,
        client: { id: parseInt(invoiceFormData.clientId) },
        contactPerson: invoiceFormData.contactPerson,
        // Convert string numbers to actual numbers
        retainerFee: parseFloat(invoiceFormData.retainerFee) || 0,
        adSpend: parseFloat(invoiceFormData.adSpend) || 0,
        platformCharges: parseFloat(invoiceFormData.platformCharges) || 0,
        taxAmount: parseFloat(invoiceFormData.taxAmount) || 0,
        discount: parseFloat(invoiceFormData.discount) || 0,
        totalAmount: parseFloat(invoiceFormData.totalAmount) || 0,
        paidAmount: parseFloat(invoiceFormData.paidAmount) || 0,
        dueAmount: parseFloat(invoiceFormData.dueAmount) || 0,
      };

      // Remove empty strings and convert to null
      Object.keys(payload).forEach((key) => {
        if (payload[key] === "") {
          payload[key] = null;
        }
      });

      console.log("📦 Submitting invoice payload:", payload);

      if (editingInvoice) {
        await updateInvoice(editingInvoice.id, payload);
        showNotification("Invoice updated successfully! ✨", "success");
      } else {
        await addInvoice(payload);
        showNotification("Invoice added successfully! 🎉", "success");
      }
      setInvoiceFormOpen(false);
      fetchInvoices();
    } catch (error) {
      console.error("❌ Error saving invoice:", error);

      let errorMessage = "Error saving invoice. Please try again.";

      if (error.message?.includes("FORBIDDEN")) {
        errorMessage = "Access denied. Please check your permissions.";
      } else if (error.message?.includes("BAD_REQUEST")) {
        errorMessage = "Invalid data sent to server. Please check your input.";
      } else if (
        error.message?.includes("NETWORK_ERROR") ||
        error.message?.includes("CONNECTION_REFUSED")
      ) {
        errorMessage = "Cannot connect to server. Please check if backend is running on port 8082.";
      } else if (error.response?.status === 400) {
        errorMessage = "Server validation failed. Please check your data.";
      } else if (error.response?.status === 500) {
        errorMessage = "Server error. Please try again later.";
      } else if (error.code === "ERR_NETWORK") {
        errorMessage = "Network error. Please check your internet connection and backend server.";
      }

      showNotification(errorMessage, "error");
    }
  };

  const handleInvoiceDelete = (id, name) => {
    showDeleteConfirmation("invoice", id, name);
  };

  // Calculate invoice amounts automatically
  const calculateInvoiceAmounts = () => {
    const retainerFee = parseFloat(invoiceFormData.retainerFee) || 0;
    const adSpend = parseFloat(invoiceFormData.adSpend) || 0;
    const platformCharges = parseFloat(invoiceFormData.platformCharges) || 0;
    const taxAmount = parseFloat(invoiceFormData.taxAmount) || 0;
    const discount = parseFloat(invoiceFormData.discount) || 0;

    const subtotal = retainerFee + adSpend + platformCharges;
    const total = subtotal + taxAmount - discount;
    const paidAmount = parseFloat(invoiceFormData.paidAmount) || 0;
    const dueAmount = Math.max(0, total - paidAmount);

    // Update status based on payment
    let status = invoiceFormData.status;
    if (!status || status === "DRAFT") {
      if (paidAmount === 0) {
        status = "DRAFT";
      } else if (paidAmount === total) {
        status = "PAID";
      } else if (paidAmount > 0 && paidAmount < total) {
        status = "PARTIALLY_PAID";
      } else {
        status = "SENT";
      }
    }

    setInvoiceFormData((prev) => ({
      ...prev,
      totalAmount: total.toFixed(2),
      dueAmount: dueAmount.toFixed(2),
      status: status,
    }));
  };

  // Auto-calculate when relevant fields change
  useEffect(() => {
    if (invoiceFormOpen) {
      calculateInvoiceAmounts();
    }
  }, [
    invoiceFormData.retainerFee,
    invoiceFormData.adSpend,
    invoiceFormData.platformCharges,
    invoiceFormData.taxAmount,
    invoiceFormData.discount,
    invoiceFormData.paidAmount,
    invoiceFormOpen,
  ]);

  // Auto-fill contact person when client is selected
  useEffect(() => {
    if (invoiceFormOpen && invoiceFormData.clientId) {
      const selectedClient = clients.find(
        (client) => client.id === parseInt(invoiceFormData.clientId)
      );
      if (selectedClient) {
        setInvoiceFormData((prev) => ({
          ...prev,
          contactPerson: selectedClient.contactPerson || "",
        }));
      }
    }
  }, [invoiceFormData.clientId, invoiceFormOpen, clients]);

  // Format GST number for display
  const formatGSTNumber = (gstNumber) => {
    if (!gstNumber) return "";
    const cleaned = gstNumber.replace(/\s/g, "").toUpperCase();
    if (cleaned.length === 15) {
      return `${cleaned.substring(0, 2)} ${cleaned.substring(2, 7)} ${cleaned.substring(
        7,
        11
      )} ${cleaned.substring(11, 12)} ${cleaned.substring(12, 13)} ${cleaned.substring(
        13,
        14
      )} ${cleaned.substring(14, 15)}`;
    }
    return gstNumber;
  };

  // Format phone number for display
  const formatPhoneNumber = (phone) => {
    if (!phone) return "N/A";
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 10) {
      return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
    }
    if (cleaned.length > 10) {
      return `+${cleaned}`;
    }
    return phone;
  };

  // Enhanced helper function to safely render values
  const renderValue = (value, isCurrency = false) => {
    if (value === null || value === undefined || value === "") return "N/A";

    if (typeof value === "object" && value !== null) {
      if (value instanceof Date) {
        return value.toLocaleDateString();
      }
      if (value.businessName) return value.businessName;
      if (value.name) return value.name;
      if (value.label) return value.label;
      if (value.id) return `ID: ${value.id}`;
      return "Object";
    }

    if (Array.isArray(value)) {
      return value.length > 0 ? `${value.length} items` : "Empty";
    }

    if (typeof value === "boolean") return value ? "Yes" : "No";

    if (isCurrency && !isNaN(value)) {
      return `₹${parseFloat(value).toLocaleString("en-IN")}`;
    }

    if (!isNaN(value) && value !== "") {
      return parseFloat(value).toLocaleString("en-IN");
    }

    if (String(value).length > 50) {
      return String(value).substring(0, 50) + "...";
    }

    return String(value);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-IN");
    } catch {
      return "Invalid Date";
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case "PAID":
        return "#34a853";
      case "OVERDUE":
        return "#ea4335";
      case "SENT":
        return "#fbbc05";
      case "DRAFT":
        return "#5f6368";
      case "PARTIALLY_PAID":
        return "#ff6d00";
      case "CANCELLED":
        return "#9e9e9e";
      default:
        return "#1a73e8";
    }
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />

      {/* Beautiful Notification Popup */}
      {notification.show && (
        <div
          style={{
            ...styles.notification,
            ...styles[
              `notification${
                notification.type.charAt(0).toUpperCase() + notification.type.slice(1)
              }`
            ],
            animation: "slideIn 0.3s ease-out forwards",
          }}
        >
          <div style={styles.notificationContent}>
            <span style={styles.notificationIcon}>
              {notification.type === "success"
                ? "🎉"
                : notification.type === "error"
                ? "❌"
                : notification.type === "warning"
                ? "⚠️"
                : "ℹ️"}
            </span>
            <span style={styles.notificationMessage}>{notification.message}</span>
            <button
              style={styles.notificationClose}
              onClick={() => setNotification({ show: false, message: "", type: "success" })}
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <div style={styles.modalOverlay}>
          <div style={styles.confirmationModal}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Confirm Delete</h3>
            </div>
            <div style={styles.modalBody}>
              <p style={styles.modalText}>
                Are you sure you want to delete <strong>&quot;{deleteModal.name}&quot;</strong>?
              </p>
              <p style={styles.modalWarning}>This action cannot be undone.</p>
            </div>
            <div style={styles.modalActions}>
              <button style={styles.cancelButton} onClick={hideDeleteConfirmation}>
                Cancel
              </button>
              <button style={styles.deleteConfirmButton} onClick={handleConfirmDelete}>
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.pageContainer}>
        {/* CLIENTS SECTION */}
        <SectionHeader title="Clients" onAdd={handleClientAdd} />
        <div style={{ overflowX: "auto", marginBottom: "40px" }}>
          <DataTable
            data={clients}
            columns={[
              { key: "clientId", label: "Client ID", width: "120px" },
              { key: "businessName", label: "Business Name", width: "150px" },
              { key: "contactPerson", label: "Contact Person", width: "120px" },
              { key: "email", label: "Email", width: "180px" },
              { key: "phone", label: "Phone", width: "120px" },
              { key: "website", label: "Website", width: "150px" },
              { key: "industry", label: "Industry", width: "120px" },
              { key: "companySize", label: "Company Size", width: "100px" },
              { key: "servicesOpted", label: "Services", width: "150px" },
              { key: "monthlyBudget", label: "Monthly Budget", width: "120px", isCurrency: true },
              { key: "campaignStartDateTime", label: "Campaign Start", width: "120px" },
              { key: "contractType", label: "Contract Type", width: "120px" },
              { key: "status", label: "Status", width: "80px" },
              { key: "assignedManager", label: "Manager", width: "120px" },
              { key: "gstNumber", label: "GST Number", width: "120px" },
              { key: "leadSource", label: "Lead Source", width: "120px" },
              { key: "targetAudience", label: "Target Audience", width: "120px" },
              { key: "kpis", label: "KPIs", width: "120px" },
              { key: "paymentTerms", label: "Payment Terms", width: "120px" },
              { key: "businessCategory", label: "Business Category", width: "120px" },
              { key: "currency", label: "Currency", width: "80px" },
            ]}
            renderRow={(c) => (
              <>
                <td style={{ ...styles.td, width: "120px" }} title={c.clientId}>
                  {renderValue(c.clientId)}
                </td>
                <td style={{ ...styles.td, width: "150px" }} title={c.businessName}>
                  {renderValue(c.businessName)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.contactPerson}>
                  {renderValue(c.contactPerson)}
                </td>
                <td style={{ ...styles.td, width: "180px" }} title={c.email}>
                  <a href={`mailto:${c.email}`} style={styles.link}>
                    {renderValue(c.email)}
                  </a>
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.phone}>
                  {c.phone ? formatPhoneNumber(c.phone) : "N/A"}
                </td>
                <td style={{ ...styles.td, width: "150px" }} title={c.website}>
                  {c.website && c.website.startsWith("http") ? (
                    <a
                      href={c.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.link}
                    >
                      {renderValue(c.website)}
                    </a>
                  ) : (
                    renderValue(c.website)
                  )}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.industry}>
                  {renderValue(c.industry)}
                </td>
                <td style={{ ...styles.td, width: "100px" }} title={c.companySize}>
                  {renderValue(c.companySize)}
                </td>
                <td style={{ ...styles.td, width: "150px" }} title={c.servicesOpted}>
                  {renderValue(c.servicesOpted)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.monthlyBudget}>
                  {renderValue(c.monthlyBudget, true)}
                </td>
                <td style={{ ...styles.td, width: "120px" }}>
                  {formatDate(c.campaignStartDateTime)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.contractType}>
                  {renderValue(c.contractType)}
                </td>
                <td style={{ ...styles.td, width: "80px" }}>
                  <span
                    style={{
                      ...styles.status,
                      backgroundColor: c.status === "ACTIVE" ? "#34a853" : "#ea4335",
                    }}
                  >
                    {renderValue(c.status)}
                  </span>
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.assignedManager}>
                  {renderValue(c.assignedManager)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.gstNumber}>
                  {c.gstNumber ? formatGSTNumber(c.gstNumber) : "N/A"}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.leadSource}>
                  {renderValue(c.leadSource)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.targetAudience}>
                  {renderValue(c.targetAudience)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.kpis}>
                  {renderValue(c.kpis)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.paymentTerms}>
                  {renderValue(c.paymentTerms)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={c.businessCategory}>
                  {renderValue(c.businessCategory)}
                </td>
                <td style={{ ...styles.td, width: "80px" }} title={c.currency}>
                  {renderValue(c.currency)}
                </td>
              </>
            )}
            onEdit={handleClientEdit}
            onDelete={(row) => handleClientDelete(row.id, row.businessName || row.clientId)}
          />
        </div>

        {/* INVOICES SECTION */}
        <SectionHeader title="Invoices" onAdd={handleInvoiceAdd} />
        <div style={{ overflowX: "auto" }}>
          <DataTable
            data={invoices}
            columns={[
              { key: "invoiceNumber", label: "Invoice Number", width: "120px" },
              { key: "client", label: "Client", width: "150px" },
              { key: "contactPerson", label: "Contact Person", width: "120px" },
              { key: "serviceType", label: "Service Type", width: "150px" },
              { key: "campaignName", label: "Campaign", width: "120px" },
              { key: "billingPeriodStart", label: "Billing Start", width: "100px" },
              { key: "billingPeriodEnd", label: "Billing End", width: "100px" },
              { key: "retainerFee", label: "Retainer Fee", width: "100px", isCurrency: true },
              { key: "adSpend", label: "Ad Spend", width: "100px", isCurrency: true },
              { key: "totalAmount", label: "Total Amount", width: "100px", isCurrency: true },
              { key: "paidAmount", label: "Paid Amount", width: "100px", isCurrency: true },
              { key: "dueAmount", label: "Due Amount", width: "100px", isCurrency: true },
              { key: "issueDate", label: "Issue Date", width: "100px" },
              { key: "dueDate", label: "Due Date", width: "100px" },
              { key: "status", label: "Status", width: "80px" },
              { key: "paymentMethod", label: "Payment Method", width: "120px" },
            ]}
            renderRow={(i) => (
              <>
                <td style={{ ...styles.td, width: "120px" }} title={i.invoiceNumber}>
                  {renderValue(i.invoiceNumber)}
                </td>
                <td style={{ ...styles.td, width: "150px" }} title={i.client?.businessName}>
                  {renderValue(i.client?.businessName)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={i.contactPerson}>
                  {renderValue(i.contactPerson)}
                </td>
                <td style={{ ...styles.td, width: "150px" }} title={i.serviceType}>
                  {renderValue(i.serviceType)}
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={i.campaignName}>
                  {renderValue(i.campaignName)}
                </td>
                <td style={{ ...styles.td, width: "100px" }}>{formatDate(i.billingPeriodStart)}</td>
                <td style={{ ...styles.td, width: "100px" }}>{formatDate(i.billingPeriodEnd)}</td>
                <td style={{ ...styles.td, width: "100px" }} title={i.retainerFee}>
                  {renderValue(i.retainerFee, true)}
                </td>
                <td style={{ ...styles.td, width: "100px" }} title={i.adSpend}>
                  {renderValue(i.adSpend, true)}
                </td>
                <td
                  style={{ ...styles.td, width: "100px", fontWeight: "bold" }}
                  title={i.totalAmount}
                >
                  {renderValue(i.totalAmount, true)}
                </td>
                <td style={{ ...styles.td, width: "100px" }} title={i.paidAmount}>
                  {renderValue(i.paidAmount, true)}
                </td>
                <td
                  style={{
                    ...styles.td,
                    width: "100px",
                    color: parseFloat(i.dueAmount) > 0 ? "#ea4335" : "#34a853",
                    fontWeight: "bold",
                  }}
                  title={i.dueAmount}
                >
                  {renderValue(i.dueAmount, true)}
                </td>
                <td style={{ ...styles.td, width: "100px" }}>{formatDate(i.issueDate)}</td>
                <td style={{ ...styles.td, width: "100px" }}>{formatDate(i.dueDate)}</td>
                <td style={{ ...styles.td, width: "80px" }}>
                  <span
                    style={{
                      ...styles.status,
                      backgroundColor: getStatusColor(i.status),
                    }}
                  >
                    {renderValue(i.status)}
                  </span>
                </td>
                <td style={{ ...styles.td, width: "120px" }} title={i.paymentMethod}>
                  {renderValue(i.paymentMethod)}
                </td>
              </>
            )}
            onEdit={handleInvoiceEdit}
            onDelete={(row) =>
              handleInvoiceDelete(row.id, row.invoiceNumber || `Invoice #${row.id}`)
            }
          />
        </div>

        {/* CLIENT FORM MODAL */}
        {clientFormOpen && (
          <FormModal
            title={editingClient ? "Edit Client" : "Add Client"}
            formData={clientFormData}
            setFormData={setClientFormData}
            onFieldChange={handleClientFieldChange}
            formErrors={clientFormErrors}
            fields={[
              {
                name: "clientId",
                label: "Client ID",
                placeholder: "e.g., CUST-2025-001",
                error: clientFormErrors.clientId,
              },
              {
                name: "businessName",
                label: "Business Name",
                required: true,
                error: clientFormErrors.businessName,
              },
              {
                name: "contactPerson",
                label: "Contact Person",
                required: true,
                error: clientFormErrors.contactPerson,
              },
              {
                name: "email",
                label: "Email",
                type: "email",
                required: true,
                placeholder: "e.g., contact@company.com",
                error: clientFormErrors.email,
              },
              {
                name: "phone",
                label: "Phone",
                type: "tel",
                placeholder: "e.g., 9876543210",
                error: clientFormErrors.phone,
              },
              {
                name: "website",
                label: "Website",
                placeholder: "e.g., https://example.com",
                error: clientFormErrors.website,
              },
              { name: "industry", label: "Industry" },
              { name: "companySize", label: "Company Size", type: "enum", options: COMPANY_SIZES },
              { name: "servicesOpted", label: "Services Opted" },
              {
                name: "monthlyBudget",
                label: "Monthly Budget",
                type: "number",
                placeholder: "e.g., 50000",
                error: clientFormErrors.monthlyBudget,
              },
              {
                name: "campaignStartDateTime",
                label: "Campaign Start",
                type: "datetime-local",
                error: clientFormErrors.campaignStartDateTime,
              },
              {
                name: "contractType",
                label: "Contract Type",
                type: "enum",
                options: CONTRACT_TYPES,
              },
              {
                name: "status",
                label: "Status",
                type: "enum",
                options: CLIENT_STATUS,
                required: true,
                error: clientFormErrors.status,
              },
              { name: "assignedManager", label: "Assigned Manager" },
              {
                name: "gstNumber",
                label: "GST Number",
                placeholder: "e.g., 07ABCDE1234F1Z5",
                error: clientFormErrors.gstNumber,
              },
              { name: "leadSource", label: "Lead Source" },
              { name: "targetAudience", label: "Target Audience" },
              { name: "kpis", label: "KPIs" },
              { name: "paymentTerms", label: "Payment Terms" },
              { name: "businessCategory", label: "Business Category" },
              { name: "currency", label: "Currency", type: "enum", options: CURRENCIES },
              { name: "notes", label: "Notes", type: "textarea" },
            ]}
            onSubmit={handleClientSubmit}
            onClose={() => setClientFormOpen(false)}
          />
        )}

        {/* INVOICE FORM MODAL */}
        {invoiceFormOpen && (
          <FormModal
            title={editingInvoice ? "Edit Invoice" : "Add Invoice"}
            formData={invoiceFormData}
            setFormData={setInvoiceFormData}
            onFieldChange={handleInvoiceFieldChange}
            formErrors={invoiceFormErrors}
            fields={[
              {
                name: "invoiceNumber",
                label: "Invoice Number",
                required: true,
                error: invoiceFormErrors.invoiceNumber,
              },
              {
                name: "clientId",
                label: "Client",
                type: "select",
                required: true,
                options: clients.map((client) => ({
                  id: client.id,
                  businessName: client.businessName,
                  contactPerson: client.contactPerson,
                  label: `${client.businessName} (${client.contactPerson})`,
                })),
                error: invoiceFormErrors.clientId,
              },
              {
                name: "serviceType",
                label: "Service Type",
                type: "enum",
                required: true,
                options: SERVICE_TYPES,
                error: invoiceFormErrors.serviceType,
              },
              { name: "campaignName", label: "Campaign Name" },
              {
                name: "billingPeriodStart",
                label: "Billing Start",
                type: "datetime-local",
                error: invoiceFormErrors.billingPeriodStart,
              },
              {
                name: "billingPeriodEnd",
                label: "Billing End",
                type: "datetime-local",
                error: invoiceFormErrors.billingPeriodEnd,
              },
              {
                name: "retainerFee",
                label: "Retainer Fee",
                type: "number",
                placeholder: "0.00",
                error: invoiceFormErrors.retainerFee,
              },
              {
                name: "adSpend",
                label: "Ad Spend",
                type: "number",
                placeholder: "0.00",
                error: invoiceFormErrors.adSpend,
              },
              {
                name: "platformCharges",
                label: "Platform Charges",
                type: "number",
                placeholder: "0.00",
                error: invoiceFormErrors.platformCharges,
              },
              {
                name: "taxAmount",
                label: "Tax Amount",
                type: "number",
                placeholder: "0.00",
                error: invoiceFormErrors.taxAmount,
              },
              {
                name: "discount",
                label: "Discount",
                type: "number",
                placeholder: "0.00",
                error: invoiceFormErrors.discount,
              },
              {
                name: "totalAmount",
                label: "Total Amount",
                type: "number",
                disabled: true,
                error: invoiceFormErrors.totalAmount,
              },
              {
                name: "paidAmount",
                label: "Paid Amount",
                type: "number",
                placeholder: "0.00",
                error: invoiceFormErrors.paidAmount,
              },
              {
                name: "dueAmount",
                label: "Due Amount",
                type: "number",
                disabled: true,
              },
              {
                name: "issueDate",
                label: "Issue Date",
                type: "datetime-local",
                required: true,
                error: invoiceFormErrors.issueDate,
              },
              {
                name: "dueDate",
                label: "Due Date",
                type: "datetime-local",
                required: true,
                error: invoiceFormErrors.dueDate,
              },
              {
                name: "status",
                label: "Status",
                type: "enum",
                required: true,
                options: INVOICE_STATUS,
                error: invoiceFormErrors.status,
              },
              {
                name: "paymentDate",
                label: "Payment Date",
                type: "datetime-local",
                error: invoiceFormErrors.paymentDate,
              },
              {
                name: "paymentMethod",
                label: "Payment Method",
                type: "enum",
                options: PAYMENT_METHODS,
              },
              { name: "paymentReference", label: "Payment Reference" },
              { name: "contactPerson", label: "Contact Person" },
              { name: "remarks", label: "Remarks" },
              { name: "notes", label: "Notes", type: "textarea" },
            ]}
            onSubmit={handleInvoiceSubmit}
            onClose={() => setInvoiceFormOpen(false)}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

// ===== REUSABLE COMPONENTS =====
const SectionHeader = ({ title, onAdd }) => (
  <div style={styles.sectionHeader}>
    <h2 style={styles.sectionTitle}>{title}</h2>
    <button style={styles.addButton} onClick={onAdd}>
      + Add {title}
    </button>
  </div>
);

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  onAdd: PropTypes.func.isRequired,
};

// Updated DataTable component with proper PropTypes
const DataTable = ({ data, columns, renderRow, onEdit, onDelete }) => (
  <table style={styles.table}>
    <thead>
      <tr>
        {columns.map((col, i) => (
          <th key={i} style={{ ...styles.th, width: col.width }}>
            {col.label}
          </th>
        ))}
        <th style={{ ...styles.th, width: "120px" }}>Actions</th>
      </tr>
    </thead>
    <tbody>
      {data.length === 0 ? (
        <tr>
          <td colSpan={columns.length + 1} style={styles.noData}>
            No data found
          </td>
        </tr>
      ) : (
        data.map((row) => (
          <tr
            key={row.id}
            style={styles.tableRow}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#f8f9fa";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#fff";
            }}
          >
            {renderRow(row)}
            <td style={{ ...styles.td, ...styles.actionsCell }}>
              <button style={styles.editBtn} onClick={() => onEdit(row)} title="Edit">
                ✏️ Edit
              </button>
              <button style={styles.deleteBtn} onClick={() => onDelete(row)} title="Delete">
                🗑️ Delete
              </button>
            </td>
          </tr>
        ))
      )}
    </tbody>
  </table>
);

DataTable.propTypes = {
  data: PropTypes.array.isRequired,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      width: PropTypes.string.isRequired,
      isCurrency: PropTypes.bool,
    })
  ).isRequired,
  renderRow: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

const FormModal = ({
  title,
  formData,
  setFormData,
  onFieldChange,
  formErrors,
  fields,
  onSubmit,
  onClose,
}) => (
  <div style={styles.formOverlay}>
    <form style={styles.form} onSubmit={onSubmit}>
      <h3 style={styles.formHeader}>{title}</h3>
      <div style={styles.formBody}>
        {fields.map((f, i) => {
          const label = f.label || f.name;
          const value = formData[f.name] || "";
          const error = f.error || "";
          const isRequired = f.required;

          if (f.type === "select") {
            return (
              <div key={i} style={styles.formGroup}>
                <label style={styles.label}>
                  {label} {isRequired && <span style={styles.requiredStar}>*</span>}
                </label>
                <select
                  style={{
                    ...styles.input,
                    ...(error ? styles.inputError : {}),
                  }}
                  value={value}
                  onChange={(e) =>
                    onFieldChange
                      ? onFieldChange(f.name, e.target.value)
                      : setFormData({ ...formData, [f.name]: e.target.value })
                  }
                >
                  <option value="">Select {label}</option>
                  {f.options.map((opt) => (
                    <option key={opt.id || opt.value} value={opt.id || opt.value}>
                      {opt.label || opt.contactPerson || opt.businessName || opt}
                    </option>
                  ))}
                </select>
                {error && <span style={styles.errorText}>{error}</span>}
              </div>
            );
          } else if (f.type === "enum") {
            return (
              <div key={i} style={styles.formGroup}>
                <label style={styles.label}>
                  {label} {isRequired && <span style={styles.requiredStar}>*</span>}
                </label>
                <select
                  style={{
                    ...styles.input,
                    ...(error ? styles.inputError : {}),
                  }}
                  value={value}
                  onChange={(e) =>
                    onFieldChange
                      ? onFieldChange(f.name, e.target.value)
                      : setFormData({ ...formData, [f.name]: e.target.value })
                  }
                >
                  <option value="">Select {label}</option>
                  {f.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {error && <span style={styles.errorText}>{error}</span>}
              </div>
            );
          } else if (f.type === "datetime-local") {
            return (
              <div key={i} style={styles.formGroup}>
                <label style={styles.label}>
                  {label} {isRequired && <span style={styles.requiredStar}>*</span>}
                </label>
                <input
                  type="datetime-local"
                  style={{
                    ...styles.input,
                    ...(error ? styles.inputError : {}),
                  }}
                  value={value}
                  onChange={(e) =>
                    onFieldChange
                      ? onFieldChange(f.name, e.target.value)
                      : setFormData({ ...formData, [f.name]: e.target.value })
                  }
                />
                {error && <span style={styles.errorText}>{error}</span>}
              </div>
            );
          } else if (f.type === "textarea") {
            return (
              <div key={i} style={styles.formGroup}>
                <label style={styles.label}>
                  {label} {isRequired && <span style={styles.requiredStar}>*</span>}
                </label>
                <textarea
                  style={{
                    ...styles.input,
                    minHeight: "80px",
                    ...(error ? styles.inputError : {}),
                  }}
                  placeholder={f.placeholder || label}
                  value={value}
                  onChange={(e) =>
                    onFieldChange
                      ? onFieldChange(f.name, e.target.value)
                      : setFormData({ ...formData, [f.name]: e.target.value })
                  }
                />
                {error && <span style={styles.errorText}>{error}</span>}
              </div>
            );
          } else if (f.disabled) {
            return (
              <div key={i} style={styles.formGroup}>
                <label style={styles.label}>{label}</label>
                <input style={styles.input} value={value} disabled />
              </div>
            );
          } else {
            return (
              <div key={i} style={styles.formGroup}>
                <label style={styles.label}>
                  {label} {isRequired && <span style={styles.requiredStar}>*</span>}
                </label>
                <input
                  type={f.type || "text"}
                  style={{
                    ...styles.input,
                    ...(error ? styles.inputError : {}),
                  }}
                  placeholder={f.placeholder || label}
                  value={value}
                  onChange={(e) =>
                    onFieldChange
                      ? onFieldChange(f.name, e.target.value)
                      : setFormData({ ...formData, [f.name]: e.target.value })
                  }
                />
                {error && <span style={styles.errorText}>{error}</span>}
              </div>
            );
          }
        })}
      </div>
      <div style={styles.formActions}>
        <button type="button" style={styles.cancelBtn} onClick={onClose}>
          Cancel
        </button>
        <button type="submit" style={styles.submitBtn}>
          {title.includes("Edit") ? "Update" : "Create"}
        </button>
      </div>
    </form>
  </div>
);

FormModal.propTypes = {
  title: PropTypes.string.isRequired,
  formData: PropTypes.object.isRequired,
  setFormData: PropTypes.func.isRequired,
  onFieldChange: PropTypes.func,
  formErrors: PropTypes.object,
  fields: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string,
      type: PropTypes.string,
      options: PropTypes.array,
      disabled: PropTypes.bool,
      placeholder: PropTypes.string,
      error: PropTypes.string,
      required: PropTypes.bool,
    })
  ).isRequired,
  onSubmit: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

// ===== STYLES =====
const styles = {
  pageContainer: {
    padding: "20px",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    padding: "0 10px",
  },
  sectionTitle: {
    color: "#1a73e8",
    fontWeight: 700,
    fontSize: "24px",
    margin: 0,
  },
  addButton: {
    backgroundColor: "#1a73e8",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 4px rgba(26, 115, 232, 0.3)",
    ":hover": {
      backgroundColor: "#1557b0",
      transform: "translateY(-1px)",
    },
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontSize: "14px",
    tableLayout: "fixed",
  },
  th: {
    backgroundColor: "#1a73e8",
    color: "#fff",
    padding: "12px 8px",
    textAlign: "left",
    fontWeight: "600",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    borderBottom: "2px solid #e0e0e0",
    fontSize: "13px",
  },
  td: {
    padding: "10px 8px",
    borderBottom: "1px solid #f0f0f0",
    fontSize: "13px",
    color: "#333",
    textAlign: "left",
    verticalAlign: "middle",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  tableRow: {
    transition: "background-color 0.2s",
  },
  noData: {
    padding: "40px",
    textAlign: "center",
    color: "#666",
    fontSize: "16px",
    fontStyle: "italic",
  },
  actionsCell: {
    textAlign: "center",
    whiteSpace: "nowrap",
  },
  editBtn: {
    marginRight: "6px",
    padding: "6px 12px",
    backgroundColor: "#34a853",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "500",
    transition: "all 0.2s ease",
    boxShadow: "0 1px 3px rgba(52, 168, 83, 0.3)",
    ":hover": {
      backgroundColor: "#2e8b47",
      transform: "translateY(-1px)",
    },
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#ea4335",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "500",
    transition: "all 0.2s ease",
    boxShadow: "0 1px 3px rgba(234, 67, 53, 0.3)",
    ":hover": {
      backgroundColor: "#d33426",
      transform: "translateY(-1px)",
    },
  },
  status: {
    padding: "4px 8px",
    borderRadius: "12px",
    color: "white",
    fontSize: "11px",
    fontWeight: "600",
    textTransform: "uppercase",
    display: "inline-block",
    textAlign: "center",
    minWidth: "60px",
  },
  link: {
    color: "#1a73e8",
    textDecoration: "none",
    ":hover": {
      textDecoration: "underline",
    },
  },
  // Form Validation Styles
  inputError: {
    borderColor: "#ea4335 !important",
    backgroundColor: "#fdf2f2",
    boxShadow: "0 0 0 2px rgba(234, 67, 53, 0.1)",
  },
  errorText: {
    color: "#ea4335",
    fontSize: "12px",
    marginTop: "4px",
    display: "block",
    fontWeight: "500",
  },
  requiredStar: {
    color: "#ea4335",
    marginLeft: "2px",
  },
  // Beautiful Notification Styles
  notification: {
    position: "fixed",
    top: "20px",
    right: "20px",
    zIndex: 9999,
    minWidth: "300px",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    animation: "slideIn 0.3s ease-out forwards",
  },
  notificationSuccess: {
    backgroundColor: "#d4edda",
    border: "1px solid #c3e6cb",
    color: "#155724",
  },
  notificationError: {
    backgroundColor: "#f8d7da",
    border: "1px solid #f5c6cb",
    color: "#721c24",
  },
  notificationInfo: {
    backgroundColor: "#cce7ff",
    border: "1px solid #b3d9ff",
    color: "#004085",
  },
  notificationContent: {
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
  },
  notificationIcon: {
    marginRight: "10px",
    fontSize: "16px",
  },
  notificationMessage: {
    flex: 1,
    fontSize: "14px",
    fontWeight: "500",
  },
  notificationClose: {
    background: "none",
    border: "none",
    fontSize: "18px",
    cursor: "pointer",
    color: "inherit",
    marginLeft: "10px",
    padding: "0",
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    ":hover": {
      opacity: "0.7",
    },
  },
  // Delete Confirmation Modal Styles
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  },
  confirmationModal: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "400px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  modalHeader: {
    marginBottom: "20px",
  },
  modalTitle: {
    color: "#ea4335",
    fontSize: "20px",
    fontWeight: "600",
    margin: 0,
  },
  modalBody: {
    marginBottom: "30px",
  },
  modalText: {
    fontSize: "16px",
    color: "#333",
    marginBottom: "10px",
    lineHeight: "1.5",
  },
  modalWarning: {
    fontSize: "14px",
    color: "#ea4335",
    fontStyle: "italic",
  },
  modalActions: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },
  cancelButton: {
    padding: "10px 20px",
    border: "1px solid #ccc",
    backgroundColor: "#f8f9fa",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.2s ease",
    ":hover": {
      backgroundColor: "#e9ecef",
    },
  },
  deleteConfirmButton: {
    padding: "10px 20px",
    backgroundColor: "#ea4335",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s ease",
    boxShadow: "0 2px 4px rgba(234, 67, 53, 0.3)",
    ":hover": {
      backgroundColor: "#d33426",
      transform: "translateY(-1px)",
    },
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
  },
  form: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "500px",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  },
  formBody: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginBottom: "20px",
  },
  formHeader: {
    marginBottom: "20px",
    color: "#1a73e8",
    fontSize: "22px",
    fontWeight: "600",
    textAlign: "center",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
    display: "flex",
    alignItems: "center",
  },
  input: {
    padding: "10px 12px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    fontSize: "14px",
    fontFamily: "inherit",
    backgroundColor: "#fff",
    transition: "all 0.2s ease",
    ":focus": {
      outline: "none",
      borderColor: "#1a73e8",
      boxShadow: "0 0 0 2px rgba(26, 115, 232, 0.1)",
    },
  },
  formActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    paddingTop: "20px",
    borderTop: "1px solid #eee",
  },
  cancelBtn: {
    padding: "10px 20px",
    border: "1px solid #ccc",
    backgroundColor: "#f8f9fa",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.2s ease",
    ":hover": {
      backgroundColor: "#e9ecef",
    },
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
    boxShadow: "0 2px 4px rgba(26, 115, 232, 0.3)",
    ":hover": {
      backgroundColor: "#1557b0",
      transform: "translateY(-1px)",
    },
  },
};

export default CRMManagementPage;
