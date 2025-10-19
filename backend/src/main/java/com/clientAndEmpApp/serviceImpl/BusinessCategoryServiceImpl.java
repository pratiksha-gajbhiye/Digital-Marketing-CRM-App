package com.clientAndEmpApp.serviceImpl;


import com.clientAndEmpApp.model.BusinessCategory;
import com.clientAndEmpApp.repository.BusinessCategoryRepository;
import com.clientAndEmpApp.service.BusinessCategoryService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BusinessCategoryServiceImpl implements BusinessCategoryService {

    private final BusinessCategoryRepository repository;

    public BusinessCategoryServiceImpl(BusinessCategoryRepository repository) {
        this.repository = repository;
    }

    @Override
    public BusinessCategory createCategory(BusinessCategory category) {
        return repository.save(category);
    }

    @Override
    public List<BusinessCategory> getAllCategories() {
        return repository.findAll();
    }

    @Override
    public Optional<BusinessCategory> getCategoryById(Long id) {
        return repository.findById(id);
    }

    @Override
    public BusinessCategory updateCategory(Long id, BusinessCategory category) {
        return repository.findById(id).map(existing -> {
            existing.setCategoryName(category.getCategoryName());
            return repository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Category not found with id " + id));
    }

    @Override
    public void deleteCategory(Long id) {
        repository.deleteById(id);
    }
}
