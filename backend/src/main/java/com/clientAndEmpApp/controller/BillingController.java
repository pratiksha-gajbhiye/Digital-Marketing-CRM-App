package com.clientAndEmpApp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.clientAndEmpApp.dto.BillingDTO;
import com.clientAndEmpApp.model.BillingPlan;
import com.clientAndEmpApp.model.Invoice;
import com.clientAndEmpApp.model.Payment;
import com.clientAndEmpApp.service.BillingService;

@RestController
@RequestMapping("/api/billing")
public class BillingController {

    @Autowired private BillingService billingService;

    @PostMapping("/create-plan")
    public ResponseEntity<BillingPlan> createPlan(@RequestBody BillingDTO dto) {
        return ResponseEntity.ok(billingService.createPlan(dto));
    }

    @PostMapping("/generate-invoice/{planId}")
    public ResponseEntity<Invoice> generateInvoice(@PathVariable Long planId) {
        return ResponseEntity.ok(billingService.generateInvoice(planId));
    }

    @PostMapping("/record-payment/{invoiceId}")
    public ResponseEntity<Payment> recordPayment(@PathVariable Long invoiceId, @RequestBody Payment payment) {
        return ResponseEntity.ok(billingService.recordPayment(invoiceId, payment));
    }

    @GetMapping("/download-invoice/{invoiceId}")
    public ResponseEntity<byte[]> downloadInvoice(@PathVariable Long invoiceId) {
        byte[] pdf = billingService.downloadInvoicePdf(invoiceId);
        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=invoice.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

    @GetMapping("/auto-reminder")
    public ResponseEntity<String> autoReminder() {
        billingService.autoReminder();
        return ResponseEntity.ok("Auto reminders sent and status updated.");
    }
}
