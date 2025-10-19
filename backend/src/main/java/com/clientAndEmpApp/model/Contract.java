package com.clientAndEmpApp.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Builder;

@Entity
@Builder
public class Contract {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String contractNumber;
    private String title;
    private String description;

    private String projectName;
    private LocalDate projectStartDate;
    private LocalDate projectEndDate;
    private String projectManager;

    private BigDecimal contractValue;
    private String currency;
    private String paymentTerms;
    private String billingCycle; // Monthly, Quarterly, etc.

    private String status; // DRAFT, ACTIVE, COMPLETED, EXPIRED
    private LocalDate signedDate;
    private LocalDate expiryDate;
    private String renewalTerms;

    private String terminationClause;
    private String confidentialityClause;
    private String slaDetails;
    private String governingLaw;

    private String fileName;
    private String filePath;

    private LocalDateTime createdAt;
    private LocalDateTime lastUpdated;
    private String uploadedBy;
    private boolean deleted = false; // soft delete flag

    private String clientBusinessName;
    private String clientContactPerson;
    @ManyToOne
    @JoinColumn(name = "client_id")
    @JsonBackReference

    private Client client;

	public Contract() {
	}

	
	
	



	public Contract(Long id, String contractNumber, String title, String description, String projectName,
			LocalDate projectStartDate, LocalDate projectEndDate, String projectManager, BigDecimal contractValue,
			String currency, String paymentTerms, String billingCycle, String status, LocalDate signedDate,
			LocalDate expiryDate, String renewalTerms, String terminationClause, String confidentialityClause,
			String slaDetails, String governingLaw, String fileName, String filePath, LocalDateTime createdAt,
			LocalDateTime lastUpdated, String uploadedBy, boolean deleted, String clientBusinessName,
			String clientContactPerson, Client client) {
		super();
		this.id = id;
		this.contractNumber = contractNumber;
		this.title = title;
		this.description = description;
		this.projectName = projectName;
		this.projectStartDate = projectStartDate;
		this.projectEndDate = projectEndDate;
		this.projectManager = projectManager;
		this.contractValue = contractValue;
		this.currency = currency;
		this.paymentTerms = paymentTerms;
		this.billingCycle = billingCycle;
		this.status = status;
		this.signedDate = signedDate;
		this.expiryDate = expiryDate;
		this.renewalTerms = renewalTerms;
		this.terminationClause = terminationClause;
		this.confidentialityClause = confidentialityClause;
		this.slaDetails = slaDetails;
		this.governingLaw = governingLaw;
		this.fileName = fileName;
		this.filePath = filePath;
		this.createdAt = createdAt;
		this.lastUpdated = lastUpdated;
		this.uploadedBy = uploadedBy;
		this.deleted = deleted;
		this.clientBusinessName = clientBusinessName;
		this.clientContactPerson = clientContactPerson;
		this.client = client;
	}







	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getContractNumber() {
		return contractNumber;
	}

	public void setContractNumber(String contractNumber) {
		this.contractNumber = contractNumber;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getProjectName() {
		return projectName;
	}

	public void setProjectName(String projectName) {
		this.projectName = projectName;
	}

	public LocalDate getProjectStartDate() {
		return projectStartDate;
	}

	public void setProjectStartDate(LocalDate projectStartDate) {
		this.projectStartDate = projectStartDate;
	}

	public LocalDate getProjectEndDate() {
		return projectEndDate;
	}

	public void setProjectEndDate(LocalDate projectEndDate) {
		this.projectEndDate = projectEndDate;
	}

	public String getProjectManager() {
		return projectManager;
	}

	public void setProjectManager(String projectManager) {
		this.projectManager = projectManager;
	}

	public BigDecimal getContractValue() {
		return contractValue;
	}

	public void setContractValue(BigDecimal contractValue) {
		this.contractValue = contractValue;
	}

	public String getCurrency() {
		return currency;
	}

	public void setCurrency(String currency) {
		this.currency = currency;
	}

	public String getPaymentTerms() {
		return paymentTerms;
	}

	public void setPaymentTerms(String paymentTerms) {
		this.paymentTerms = paymentTerms;
	}

	public String getBillingCycle() {
		return billingCycle;
	}

	public void setBillingCycle(String billingCycle) {
		this.billingCycle = billingCycle;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public LocalDate getSignedDate() {
		return signedDate;
	}

	public void setSignedDate(LocalDate signedDate) {
		this.signedDate = signedDate;
	}

	public LocalDate getExpiryDate() {
		return expiryDate;
	}

	public void setExpiryDate(LocalDate expiryDate) {
		this.expiryDate = expiryDate;
	}

	public String getRenewalTerms() {
		return renewalTerms;
	}

	public void setRenewalTerms(String renewalTerms) {
		this.renewalTerms = renewalTerms;
	}

	public String getTerminationClause() {
		return terminationClause;
	}

	public void setTerminationClause(String terminationClause) {
		this.terminationClause = terminationClause;
	}

	public String getConfidentialityClause() {
		return confidentialityClause;
	}

	public void setConfidentialityClause(String confidentialityClause) {
		this.confidentialityClause = confidentialityClause;
	}

	public String getSlaDetails() {
		return slaDetails;
	}

	public void setSlaDetails(String slaDetails) {
		this.slaDetails = slaDetails;
	}

	public String getGoverningLaw() {
		return governingLaw;
	}

	public void setGoverningLaw(String governingLaw) {
		this.governingLaw = governingLaw;
	}

	public String getFileName() {
		return fileName;
	}

	public void setFileName(String fileName) {
		this.fileName = fileName;
	}

	public String getFilePath() {
		return filePath;
	}

	public void setFilePath(String filePath) {
		this.filePath = filePath;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public LocalDateTime getLastUpdated() {
		return lastUpdated;
	}

	public void setLastUpdated(LocalDateTime lastUpdated) {
		this.lastUpdated = lastUpdated;
	}

	public String getUploadedBy() {
		return uploadedBy;
	}

	public void setUploadedBy(String uploadedBy) {
		this.uploadedBy = uploadedBy;
	}

	public Client getClient() {
		return client;
	}

	public void setClient(Client client) {
		this.client = client;
	}



	public boolean isDeleted() {
		return deleted;
	}



	public void setDeleted(boolean deleted) {
		this.deleted = deleted;
	}



	public String getClientBusinessName() {
		return clientBusinessName;
	}



	public void setClientBusinessName(String clientBusinessName) {
		this.clientBusinessName = clientBusinessName;
	}



	public String getClientContactPerson() {
		return clientContactPerson;
	}



	public void setClientContactPerson(String clientContactPerson) {
		this.clientContactPerson = clientContactPerson;
	}





}
