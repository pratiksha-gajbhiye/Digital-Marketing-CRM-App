package com.clientAndEmpApp.dto;


import com.clientAndEmpApp.enum1.ClientStatus;
import com.clientAndEmpApp.enum1.CompanySize;
import com.clientAndEmpApp.enum1.ContractType;
import com.clientAndEmpApp.enum1.Currency;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClientDTO {

    private Long id;
    private String clientId;
    private String businessName;
    private String contactPerson;
    private String email;
    private String phone;
    private String website;
    private String industry;
    private CompanySize companySize;
    private String servicesOpted;
    private Double monthlyBudget;
    private LocalDateTime campaignStartDateTime;
    private ContractType contractType;
    private ClientStatus status;
    private String assignedManager;
    private String gstNumber;
    private String leadSource;
    private String targetAudience;
    private String kpis;
    private String paymentTerms;

    // ✅ direct business category name
    private String businessCategory;

    private Currency currency;
    private String notes;
    private boolean deleted;
    private boolean online;
	
    public ClientDTO() {
		super();
	}

	public ClientDTO(Long id, String clientId, String businessName, String contactPerson, String email, String phone,
			String website, String industry, CompanySize companySize, String servicesOpted, Double monthlyBudget,
			LocalDateTime campaignStartDateTime, ContractType contractType, ClientStatus status, String assignedManager,
			String gstNumber, String leadSource, String targetAudience, String kpis, String paymentTerms,
			String businessCategory, Currency currency, String notes, boolean deleted, boolean online) {
		super();
		this.id = id;
		this.clientId = clientId;
		this.businessName = businessName;
		this.contactPerson = contactPerson;
		this.email = email;
		this.phone = phone;
		this.website = website;
		this.industry = industry;
		this.companySize = companySize;
		this.servicesOpted = servicesOpted;
		this.monthlyBudget = monthlyBudget;
		this.campaignStartDateTime = campaignStartDateTime;
		this.contractType = contractType;
		this.status = status;
		this.assignedManager = assignedManager;
		this.gstNumber = gstNumber;
		this.leadSource = leadSource;
		this.targetAudience = targetAudience;
		this.kpis = kpis;
		this.paymentTerms = paymentTerms;
		this.businessCategory = businessCategory;
		this.currency = currency;
		this.notes = notes;
		this.deleted = deleted;
		this.online = online;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getClientId() {
		return clientId;
	}

	public void setClientId(String clientId) {
		this.clientId = clientId;
	}

	public String getBusinessName() {
		return businessName;
	}

	public void setBusinessName(String businessName) {
		this.businessName = businessName;
	}

	public String getContactPerson() {
		return contactPerson;
	}

	public void setContactPerson(String contactPerson) {
		this.contactPerson = contactPerson;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public String getWebsite() {
		return website;
	}

	public void setWebsite(String website) {
		this.website = website;
	}

	public String getIndustry() {
		return industry;
	}

	public void setIndustry(String industry) {
		this.industry = industry;
	}

	public CompanySize getCompanySize() {
		return companySize;
	}

	public void setCompanySize(CompanySize companySize) {
		this.companySize = companySize;
	}

	public String getServicesOpted() {
		return servicesOpted;
	}

	public void setServicesOpted(String servicesOpted) {
		this.servicesOpted = servicesOpted;
	}

	public Double getMonthlyBudget() {
		return monthlyBudget;
	}

	public void setMonthlyBudget(Double monthlyBudget) {
		this.monthlyBudget = monthlyBudget;
	}

	public LocalDateTime getCampaignStartDateTime() {
		return campaignStartDateTime;
	}

	public void setCampaignStartDateTime(LocalDateTime campaignStartDateTime) {
		this.campaignStartDateTime = campaignStartDateTime;
	}

	public ContractType getContractType() {
		return contractType;
	}

	public void setContractType(ContractType contractType) {
		this.contractType = contractType;
	}

	public ClientStatus getStatus() {
		return status;
	}

	public void setStatus(ClientStatus status) {
		this.status = status;
	}

	public String getAssignedManager() {
		return assignedManager;
	}

	public void setAssignedManager(String assignedManager) {
		this.assignedManager = assignedManager;
	}

	public String getGstNumber() {
		return gstNumber;
	}

	public void setGstNumber(String gstNumber) {
		this.gstNumber = gstNumber;
	}

	public String getLeadSource() {
		return leadSource;
	}

	public void setLeadSource(String leadSource) {
		this.leadSource = leadSource;
	}

	public String getTargetAudience() {
		return targetAudience;
	}

	public void setTargetAudience(String targetAudience) {
		this.targetAudience = targetAudience;
	}

	public String getKpis() {
		return kpis;
	}

	public void setKpis(String kpis) {
		this.kpis = kpis;
	}

	public String getPaymentTerms() {
		return paymentTerms;
	}

	public void setPaymentTerms(String paymentTerms) {
		this.paymentTerms = paymentTerms;
	}

	public String getBusinessCategory() {
		return businessCategory;
	}

	public void setBusinessCategory(String businessCategory) {
		this.businessCategory = businessCategory;
	}

	public Currency getCurrency() {
		return currency;
	}

	public void setCurrency(Currency currency) {
		this.currency = currency;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}

	public boolean isDeleted() {
		return deleted;
	}

	public void setDeleted(boolean deleted) {
		this.deleted = deleted;
	}

	public boolean isOnline() {
		return online;
	}

	public void setOnline(boolean online) {
		this.online = online;
	}


}
