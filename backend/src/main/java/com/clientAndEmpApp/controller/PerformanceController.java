package com.clientAndEmpApp.controller;

import com.clientAndEmpApp.dto.PerformanceDTO;
import com.clientAndEmpApp.model.Performance;
import com.clientAndEmpApp.service.PerformanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/performances")
@CrossOrigin(origins = "http://localhost:3000") // React frontend URL
public class PerformanceController {

    private final PerformanceService performanceService;

    public PerformanceController(PerformanceService performanceService) {
        this.performanceService = performanceService;
    }

    // ✅ Create Performance
    @PostMapping
    public ResponseEntity<PerformanceDTO> createPerformance(@RequestBody PerformanceDTO dto) {
        return ResponseEntity.ok(performanceService.createPerformance(dto));
    }

    // ✅ Get All Performances
    @GetMapping
    public ResponseEntity<List<PerformanceDTO>> getAllPerformances() {
        return ResponseEntity.ok(performanceService.getAllPerformances());
    }

    // ✅ Get Performance by ID
    @GetMapping("/{id}")
    public ResponseEntity<PerformanceDTO> getPerformanceById(@PathVariable Long id) {
        PerformanceDTO dto = performanceService.getPerformanceById(id);
        return dto != null ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
    }

    // ✅ Get by Category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<PerformanceDTO>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(performanceService.getByCategory(category));
    }

    // ✅ Update Performance
    @PutMapping("/{id}")
    public ResponseEntity<Performance> updatePerformance(@PathVariable Long id, @RequestBody Performance updatedPerf) {
        try {
            Performance perf = performanceService.updatePerformance(id, updatedPerf);
            return ResponseEntity.ok(perf);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // ✅ Delete Performance
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePerformance(@PathVariable Long id) {
        performanceService.deletePerformance(id);
        return ResponseEntity.noContent().build();
    }
}
