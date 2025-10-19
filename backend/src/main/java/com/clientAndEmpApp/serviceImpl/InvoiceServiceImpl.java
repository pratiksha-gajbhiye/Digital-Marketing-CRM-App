package com.clientAndEmpApp.serviceImpl;

import com.clientAndEmpApp.model.Invoice;
import com.clientAndEmpApp.model.InvoiceItem;
import com.clientAndEmpApp.model.Client;
import com.clientAndEmpApp.repository.InvoiceRepository;
import com.clientAndEmpApp.repository.ClientRepository;
import com.clientAndEmpApp.service.InvoiceService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class InvoiceServiceImpl implements InvoiceService {

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private ClientRepository clientRepository; // Add this

    // Auto-generate invoice number like INV-2025-001
    private String generateInvoiceNumber() {
        String year = String.valueOf(LocalDate.now().getYear());
        Long lastId = invoiceRepository.findTopByOrderByIdDesc()
                .map(Invoice::getId)
                .orElse(0L);
        return "INV-" + year + "-" + String.format("%03d", lastId + 1);
    }

    @Override
    @Transactional
    public Invoice saveInvoice(Invoice invoice) {
        // Auto-generate invoice number if null
        if (invoice.getInvoiceNumber() == null || invoice.getInvoiceNumber().isEmpty()) {
            invoice.setInvoiceNumber(generateInvoiceNumber());
        }

        // Fetch and set the managed client entity
        if (invoice.getClient() != null && invoice.getClient().getId() != null) {
            Client managedClient = clientRepository.findById(invoice.getClient().getId())
                    .orElseThrow(() -> new RuntimeException("Client not found with id " + invoice.getClient().getId()));
            invoice.setClient(managedClient);
        }

        // Calculate totalAmount from items if provided
        if (invoice.getItems() != null && !invoice.getItems().isEmpty()) {
            double total = 0;
            for (InvoiceItem item : invoice.getItems()) {
                item.setAmount(item.getUnitPrice() * item.getQuantity());
                total += item.getAmount() + item.getTaxAmount() - (item.getDiscount() != null ? item.getDiscount() : 0);
                item.setInvoice(invoice); // set parent reference
            }
            invoice.setTotalAmount(total + (invoice.getPlatformCharges() != null ? invoice.getPlatformCharges() : 0)
                    + (invoice.getAdSpend() != null ? invoice.getAdSpend() : 0)
                    + (invoice.getRetainerFee() != null ? invoice.getRetainerFee() : 0)
                    + (invoice.getTaxAmount() != null ? invoice.getTaxAmount() : 0)
                    - (invoice.getDiscount() != null ? invoice.getDiscount() : 0));
            
            invoice.setDueAmount(invoice.getTotalAmount() - (invoice.getPaidAmount() != null ? invoice.getPaidAmount() : 0));
        }

        return invoiceRepository.save(invoice);
    }

    @Override
    @Transactional
    public Invoice updateInvoice(Long id, Invoice invoice) {
        Invoice existing = invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found with id " + id));

        existing.setServiceType(invoice.getServiceType());
        existing.setCampaignName(invoice.getCampaignName());
        existing.setBillingPeriodStart(invoice.getBillingPeriodStart());
        existing.setBillingPeriodEnd(invoice.getBillingPeriodEnd());
        existing.setRetainerFee(invoice.getRetainerFee());
        existing.setAdSpend(invoice.getAdSpend());
        existing.setPlatformCharges(invoice.getPlatformCharges());
        existing.setTaxAmount(invoice.getTaxAmount());
        existing.setDiscount(invoice.getDiscount());
        existing.setPaidAmount(invoice.getPaidAmount());
        existing.setIssueDate(invoice.getIssueDate());
        existing.setDueDate(invoice.getDueDate());
        existing.setPaymentDate(invoice.getPaymentDate());
        existing.setPaymentMethod(invoice.getPaymentMethod());
        existing.setPaymentReference(invoice.getPaymentReference());
        existing.setContactPerson(invoice.getContactPerson());

        // Fetch and set the managed client entity
        if (invoice.getClient() != null && invoice.getClient().getId() != null) {
            Client managedClient = clientRepository.findById(invoice.getClient().getId())
                    .orElseThrow(() -> new RuntimeException("Client not found with id " + invoice.getClient().getId()));
            existing.setClient(managedClient);
        } else {
            existing.setClient(null);
        }
        
        existing.setStatus(invoice.getStatus());
        existing.setRemarks(invoice.getRemarks());
        existing.setNotes(invoice.getNotes());
        existing.setPdfPath(invoice.getPdfPath());

        // Update items
        existing.getItems().clear();
        if (invoice.getItems() != null) {
            for (InvoiceItem item : invoice.getItems()) {
                item.setInvoice(existing);
                item.setAmount(item.getUnitPrice() * item.getQuantity());
                existing.getItems().add(item);
            }
        }

        // Recalculate totals
        double total = 0;
        for (InvoiceItem item : existing.getItems()) {
            total += item.getAmount() + (item.getTaxAmount() != null ? item.getTaxAmount() : 0)
                    - (item.getDiscount() != null ? item.getDiscount() : 0);
        }
        existing.setTotalAmount(total + (existing.getPlatformCharges() != null ? existing.getPlatformCharges() : 0)
                + (existing.getAdSpend() != null ? existing.getAdSpend() : 0)
                + (existing.getRetainerFee() != null ? existing.getRetainerFee() : 0)
                + (existing.getTaxAmount() != null ? existing.getTaxAmount() : 0)
                - (existing.getDiscount() != null ? existing.getDiscount() : 0));
        existing.setDueAmount(existing.getTotalAmount() - (existing.getPaidAmount() != null ? existing.getPaidAmount() : 0));

        return invoiceRepository.save(existing);
    }

    @Override
    public void deleteInvoice(Long id) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found with id " + id));
        invoice.setDeleted(true); // Soft delete
        invoiceRepository.save(invoice);
    }

    @Override
    public Invoice getInvoiceById(Long id) {
        return invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found with id " + id));
    }

    @Override
    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    @Override
    public List<Invoice> getInvoicesByClient(Long clientId) {
        return invoiceRepository.findByClientId(clientId);
    }

    @Override
    public List<Invoice> getInvoicesByStatus(String status) {
        return invoiceRepository.findByStatus(status);
    }
}