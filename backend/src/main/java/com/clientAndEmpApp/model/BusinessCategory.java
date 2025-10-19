package com.clientAndEmpApp.model;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class BusinessCategory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String categoryName; // e.g. E-commerce, Education, Healthcare
    private boolean deleted = false; // soft delete flag

	public BusinessCategory() {
	}

	
	public BusinessCategory(Long id, String categoryName, boolean deleted) {
		super();
		this.id = id;
		this.categoryName = categoryName;
		this.deleted = deleted;
	}



	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getCategoryName() {
		return categoryName;
	}

	public void setCategoryName(String categoryName) {
		this.categoryName = categoryName;
	}
}
