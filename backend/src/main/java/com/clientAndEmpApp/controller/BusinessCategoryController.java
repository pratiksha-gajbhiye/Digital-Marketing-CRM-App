package com.clientAndEmpApp.controller;

import com.clientAndEmpApp.model.BusinessCategory;
import com.clientAndEmpApp.service.BusinessCategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/business-categories")
@CrossOrigin(origins = "http://localhost:3000") // React frontend ke liye
public class BusinessCategoryController {

    private final BusinessCategoryService service;

    public BusinessCategoryController(BusinessCategoryService service) {
        this.service = service;
    }

    // Create
    @PostMapping
    public ResponseEntity<BusinessCategory> createCategory(@RequestBody BusinessCategory category) {
        return ResponseEntity.ok(service.createCategory(category));
    }

    // Get All
    @GetMapping
    public ResponseEntity<List<BusinessCategory>> getAllCategories() {
        return ResponseEntity.ok(service.getAllCategories());
    }

    // Get by ID
    @GetMapping("/{id}")
    public ResponseEntity<BusinessCategory> getCategoryById(@PathVariable Long id) {
        return service.getCategoryById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update
    @PutMapping("/{id}")
    public ResponseEntity<BusinessCategory> updateCategory(
            @PathVariable Long id,
            @RequestBody BusinessCategory category) {
        return ResponseEntity.ok(service.updateCategory(id, category));
    }

    // Delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        service.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }
}
