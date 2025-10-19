package com.clientAndEmpApp.dto;

public class InvoiceItemDTO {
    private Long id;
    private String serviceName;
    private String description;
    private Integer quantity;
    private Double unitPrice;
    private Double amount;
    private Double taxAmount;
    private Double discount;
    private String contactPerson;     // Contact person for this invoice

    public InvoiceItemDTO() {
		super();
	}

	
    

	public InvoiceItemDTO(Long id, String serviceName, String description, Integer quantity, Double unitPrice,
			Double amount, Double taxAmount, Double discount, String contactPerson) {
		super();
		this.id = id;
		this.serviceName = serviceName;
		this.description = description;
		this.quantity = quantity;
		this.unitPrice = unitPrice;
		this.amount = amount;
		this.taxAmount = taxAmount;
		this.discount = discount;
		this.contactPerson = contactPerson;
	}




	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getServiceName() {
		return serviceName;
	}

	public void setServiceName(String serviceName) {
		this.serviceName = serviceName;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public Integer getQuantity() {
		return quantity;
	}

	public void setQuantity(Integer quantity) {
		this.quantity = quantity;
	}

	public Double getUnitPrice() {
		return unitPrice;
	}

	public void setUnitPrice(Double unitPrice) {
		this.unitPrice = unitPrice;
	}

	public Double getAmount() {
		return amount;
	}

	public void setAmount(Double amount) {
		this.amount = amount;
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




	public String getContactPerson() {
		return contactPerson;
	}




	public void setContactPerson(String contactPerson) {
		this.contactPerson = contactPerson;
	}





}