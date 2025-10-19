package com.clientAndEmpApp.service;

import com.clientAndEmpApp.dto.BillingDTO;
import com.clientAndEmpApp.model.BillingPlan;
import com.clientAndEmpApp.model.Invoice;
import com.clientAndEmpApp.model.Payment;

public interface BillingService {
    BillingPlan createPlan(BillingDTO dto);
    Invoice generateInvoice(Long planId);
    Payment recordPayment(Long invoiceId, Payment payment);
    byte[] downloadInvoicePdf(Long invoiceId);
    void autoReminder();
    String generateBill();

}
