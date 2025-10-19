package com.clientAndEmpApp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.clientAndEmpApp.serviceImpl.ReportService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    
    
    public ReportController(ReportService reportService) {
		super();
		this.reportService = reportService;
	}

	@GetMapping("/client-performance")
    public ResponseEntity<?> getClientCampaignPerformance() {
        return ResponseEntity.ok(reportService.getClientCampaignPerformance());
    }

    @GetMapping("/revenue")
    public ResponseEntity<?> getRevenuePerClient() {
        return ResponseEntity.ok(reportService.getRevenuePerClient());
    }

    @GetMapping("."
    		+ "/roi")
    public ResponseEntity<?> getCampaignROI() {
        return ResponseEntity.ok(reportService.getCampaignROI());
    }

    @GetMapping("/lead-conversion")
    public ResponseEntity<?> getLeadConversionStats() {
        return ResponseEntity.ok(reportService.getLeadConversionStats());
    }
}
