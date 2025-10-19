package com.clientAndEmpApp.model;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.clientAndEmpApp.enum1.InvoiceStatus;
import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;

@Entity
public class Invoice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String invoiceNumber;

    private LocalDate issueDate;
    private LocalDate dueDate;

    private String serviceType;       // SEO, Ads, SMM etc.
    private String campaignName;      // Campaign reference
    private LocalDate billingPeriodStart;
    private LocalDate billingPeriodEnd;
    private String contactPerson;     // Contact person for this invoice

    private Double retainerFee;       // Service charges
    private Double adSpend;           // Actual ad budget spent
    private Double platformCharges;   // Google/Facebook fees if applicable
    private Double taxAmount;         // GST/VAT
    private Double discount;
    private Double totalAmount;
    private Double paidAmount;
    private Double dueAmount;

    @Enumerated(EnumType.STRING)
    private InvoiceStatus status;     // PAID, UNPAID, PARTIALLY_PAID

    private LocalDate paymentDate;
    private String paymentMethod;     // Bank Transfer, UPI, Paypal, etc.
    private String paymentReference;  // UTR, Txn ID

    private boolean deleted = false;

    @ManyToOne
    @JoinColumn(name = "client_id")
    @JsonBackReference
    private Client client;

    // 👇 One Invoice -> Many Items
    @OneToMany(mappedBy = "invoice", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<InvoiceItem> items = new ArrayList<>();

    private String remarks;
    private String notes;
    private String pdfPath;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }

	public Invoice() {
		super();
	}

	
	
	
	

	public Invoice(Long id, String invoiceNumber, LocalDate issueDate, LocalDate dueDate, String serviceType,
			String campaignName, LocalDate billingPeriodStart, LocalDate billingPeriodEnd, String contactPerson,
			Double retainerFee, Double adSpend, Double platformCharges, Double taxAmount, Double discount,
			Double totalAmount, Double paidAmount, Double dueAmount, InvoiceStatus status, LocalDate paymentDate,
			String paymentMethod, String paymentReference, boolean deleted, Client client, List<InvoiceItem> items,
			String remarks, String notes, String pdfPath, LocalDateTime createdAt, LocalDateTime updatedAt) {
		super();
		this.id = id;
		this.invoiceNumber = invoiceNumber;
		this.issueDate = issueDate;
		this.dueDate = dueDate;
		this.serviceType = serviceType;
		this.campaignName = campaignName;
		this.billingPeriodStart = billingPeriodStart;
		this.billingPeriodEnd = billingPeriodEnd;
		this.contactPerson = contactPerson;
		this.retainerFee = retainerFee;
		this.adSpend = adSpend;
		this.platformCharges = platformCharges;
		this.taxAmount = taxAmount;
		this.discount = discount;
		this.totalAmount = totalAmount;
		this.paidAmount = paidAmount;
		this.dueAmount = dueAmount;
		this.status = status;
		this.paymentDate = paymentDate;
		this.paymentMethod = paymentMethod;
		this.paymentReference = paymentReference;
		this.deleted = deleted;
		this.client = client;
		this.items = items;
		this.remarks = remarks;
		this.notes = notes;
		this.pdfPath = pdfPath;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getInvoiceNumber() {
		return invoiceNumber;
	}

	public void setInvoiceNumber(String invoiceNumber) {
		this.invoiceNumber = invoiceNumber;
	}

	public LocalDate getIssueDate() {
		return issueDate;
	}

	public void setIssueDate(LocalDate issueDate) {
		this.issueDate = issueDate;
	}

	public LocalDate getDueDate() {
		return dueDate;
	}

	public void setDueDate(LocalDate dueDate) {
		this.dueDate = dueDate;
	}

	public String getServiceType() {
		return serviceType;
	}

	public void setServiceType(String serviceType) {
		this.serviceType = serviceType;
	}

	public String getCampaignName() {
		return campaignName;
	}

	public void setCampaignName(String campaignName) {
		this.campaignName = campaignName;
	}

	public LocalDate getBillingPeriodStart() {
		return billingPeriodStart;
	}

	public void setBillingPeriodStart(LocalDate billingPeriodStart) {
		this.billingPeriodStart = billingPeriodStart;
	}

	public LocalDate getBillingPeriodEnd() {
		return billingPeriodEnd;
	}

	public void setBillingPeriodEnd(LocalDate billingPeriodEnd) {
		this.billingPeriodEnd = billingPeriodEnd;
	}

	public Double getRetainerFee() {
		return retainerFee;
	}

	public void setRetainerFee(Double retainerFee) {
		this.retainerFee = retainerFee;
	}

	public Double getAdSpend() {
		return adSpend;
	}

	public void setAdSpend(Double adSpend) {
		this.adSpend = adSpend;
	}

	public Double getPlatformCharges() {
		return platformCharges;
	}

	public void setPlatformCharges(Double platformCharges) {
		this.platformCharges = platformCharges;
	}

	public Double getTaxAmount() {
		return taxAmount;
	}

	public void setTaxAmount(Double taxAmount) {
		this.taxAmount = taxAmount;
	}

	public Double getDiscount() {
		return discount;
	}

	public void setDiscount(Double discount) {
		this.discount = discount;
	}

	public Double getTotalAmount() {
		return totalAmount;
	}

	public void setTotalAmount(Double totalAmount) {
		this.totalAmount = totalAmount;
	}

	public Double getPaidAmount() {
		return paidAmount;
	}

	public void setPaidAmount(Double paidAmount) {
		this.paidAmount = paidAmount;
	}

	public Double getDueAmount() {
		return dueAmount;
	}

	public void setDueAmount(Double dueAmount) {
		this.dueAmount = dueAmount;
	}

	public InvoiceStatus getStatus() {
		return status;
	}

	public void setStatus(InvoiceStatus status) {
		this.status = status;
	}

	public LocalDate getPaymentDate() {
		return paymentDate;
	}

	public void setPaymentDate(LocalDate paymentDate) {
		this.paymentDate = paymentDate;
	}

	public String getPaymentMethod() {
		return paymentMethod;
	}

	public void setPaymentMethod(String paymentMethod) {
		this.paymentMethod = paymentMethod;
	}

	public String getPaymentReference() {
		return paymentReference;
	}

	public void setPaymentReference(String paymentReference) {
		this.paymentReference = paymentReference;
	}

	public boolean isDeleted() {
		return deleted;
	}

	public void setDeleted(boolean deleted) {
		this.deleted = deleted;
	}

	public Client getClient() {
		return client;
	}

	public void setClient(Client client) {
		this.client = client;
	}

	public List<InvoiceItem> getItems() {
		return items;
	}

	public void setItems(List<InvoiceItem> items) {
		this.items = items;
	}

	public String getRemarks() {
		return remarks;
	}

	public void setRemarks(String remarks) {
		this.remarks = remarks;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}

	public String getPdfPath() {
		return pdfPath;
	}

	public void setPdfPath(String pdfPath) {
		this.pdfPath = pdfPath;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}

	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}

	public String getContactPerson() {
		return contactPerson;
	}

	public void setContactPerson(String contactPerson) {
		this.contactPerson = contactPerson;
	}
    
    
    
    
    
}
