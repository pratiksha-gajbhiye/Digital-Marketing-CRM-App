package com.clientAndEmpApp.dto;

public class BillingDTO {
    private String clientName;
    private String planType;
    private Double amount;
    private String billingCycle;
    private Double gstPercentage;
	
    
    public BillingDTO() {
	}


	public BillingDTO(String clientName, String planType, Double amount, String billingCycle, Double gstPercentage) {
		super();
		this.clientName = clientName;
		this.planType = planType;
		this.amount = amount;
		this.billingCycle = billingCycle;
		this.gstPercentage = gstPercentage;
	}


	public String getClientName() {
		return clientName;
	}


	public void setClientName(String clientName) {
		this.clientName = clientName;
	}


	public String getPlanType() {
		return planType;
	}


	public void setPlanType(String planType) {
		this.planType = planType;
	}


	public Double getAmount() {
		return amount;
	}


	public void setAmount(Double amount) {
		this.amount = amount;
	}


	public String getBillingCycle() {
		return billingCycle;
	}


	public void setBillingCycle(String billingCycle) {
		this.billingCycle = billingCycle;
	}


	public Double getGstPercentage() {
		return gstPercentage;
	}


	public void setGstPercentage(Double gstPercentage) {
		this.gstPercentage = gstPercentage;
	}




}