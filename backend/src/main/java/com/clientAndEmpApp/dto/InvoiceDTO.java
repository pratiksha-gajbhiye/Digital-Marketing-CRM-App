package com.clientAndEmpApp.dto;

import lombok.*;
import java.time.LocalDate;

import com.clientAndEmpApp.enum1.InvoiceStatus;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InvoiceDTO {
    private Long id;
    private String invoiceNumber;
    private LocalDate issueDate;
    private LocalDate dueDate;

    private String serviceType;
    private String campaignName;
    private LocalDate billingPeriodStart;
    private LocalDate billingPeriodEnd;

    private Double retainerFee;
    private Double adSpend;
    private Double platformCharges;
    private Double taxAmount;
    private Double discount;
    private Double totalAmount;
    private Double paidAmount;
    private Double dueAmount;

    private InvoiceStatus status;

    private LocalDate paymentDate;
    private String paymentMethod;
    private String paymentReference;

    private String remarks;
    private String notes;
    private String pdfPath;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    private Long clientId; // सिर्फ ID expose करेंगे, पूरा Client entity नहीं

    private List<InvoiceItemDTO> items; // nested items

	public InvoiceDTO() {
		super();
	}

	public InvoiceDTO(Long id, String invoiceNumber, LocalDate issueDate, LocalDate dueDate, String serviceType,
			String campaignName, LocalDate billingPeriodStart, LocalDate billingPeriodEnd, Double retainerFee,
			Double adSpend, Double platformCharges, Double taxAmount, Double discount, Double totalAmount,
			Double paidAmount, Double dueAmount, InvoiceStatus status, LocalDate paymentDate, String paymentMethod,
			String paymentReference, String remarks, String notes, String pdfPath, LocalDateTime createdAt,
			LocalDateTime updatedAt, Long clientId, List<InvoiceItemDTO> items) {
		super();
		this.id = id;
		this.invoiceNumber = invoiceNumber;
		this.issueDate = issueDate;
		this.dueDate = dueDate;
		this.serviceType = serviceType;
		this.campaignName = campaignName;
		this.billingPeriodStart = billingPeriodStart;
		this.billingPeriodEnd = billingPeriodEnd;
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
		this.remarks = remarks;
		this.notes = notes;
		this.pdfPath = pdfPath;
		this.createdAt = createdAt;
		this.updatedAt = updatedAt;
		this.clientId = clientId;
		this.items = items;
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

	public Long getClientId() {
		return clientId;
	}

	public void setClientId(Long clientId) {
		this.clientId = clientId;
	}

	public List<InvoiceItemDTO> getItems() {
		return items;
	}

	public void setItems(List<InvoiceItemDTO> items) {
		this.items = items;
	}





}
