package com.clientAndEmpApp.service;


import com.clientAndEmpApp.model.BusinessCategory;

import java.util.List;
import java.util.Optional;

public interface BusinessCategoryService {
    BusinessCategory createCategory(BusinessCategory category);
    List<BusinessCategory> getAllCategories();
    Optional<BusinessCategory> getCategoryById(Long id);
    BusinessCategory updateCategory(Long id, BusinessCategory category);
    void deleteCategory(Long id);
}
