package com.clientAndEmpApp.serviceImpl;


import org.springframework.stereotype.Service;
import com.clientAndEmpApp.dto.BillingDTO;
import com.clientAndEmpApp.model.BillingPlan;
import com.clientAndEmpApp.model.Invoice;
import com.clientAndEmpApp.model.Payment;
import com.clientAndEmpApp.service.BillingService;

@Service
public class BillingServiceImpl implements BillingService {

    @Override
    public String generateBill() {
        return "Bill generated successfully!";
    }

    @Override
    public BillingPlan createPlan(BillingDTO dto) {
        return null;
    }

    @Override
    public Invoice generateInvoice(Long planId) {
        return null;
    }

    @Override
    public Payment recordPayment(Long invoiceId, Payment payment) {
        return null;
    }

    @Override
    public byte[] downloadInvoicePdf(Long invoiceId) {
        return null;
    }

    @Override
    public void autoReminder() {
    }
}
