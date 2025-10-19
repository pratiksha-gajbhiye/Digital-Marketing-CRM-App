package com.clientAndEmpApp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.clientAndEmpApp.model.BusinessCategory;

public interface BusinessCategoryRepository extends JpaRepository<BusinessCategory, Long> {}


