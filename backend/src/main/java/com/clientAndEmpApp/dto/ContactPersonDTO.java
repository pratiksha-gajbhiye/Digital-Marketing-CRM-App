package com.clientAndEmpApp.dto;


public class ContactPersonDTO {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String designation;
	
    public ContactPersonDTO() {
	}

	public ContactPersonDTO(Long id, String name, String email, String phone, String designation) {
		super();
		this.id = id;
		this.name = name;
		this.email = email;
		this.phone = phone;
		this.designation = designation;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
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

	public String getDesignation() {
		return designation;
	}

	public void setDesignation(String designation) {
		this.designation = designation;
	}



}
