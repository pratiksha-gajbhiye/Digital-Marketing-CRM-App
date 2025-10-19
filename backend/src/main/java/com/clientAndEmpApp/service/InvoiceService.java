package com.clientAndEmpApp.service;


import com.clientAndEmpApp.model.Invoice;

import java.util.List;

public interface InvoiceService {

    Invoice saveInvoice(Invoice invoice);

    Invoice updateInvoice(Long id, Invoice invoice);

    void deleteInvoice(Long id);

    Invoice getInvoiceById(Long id);

    List<Invoice> getAllInvoices();

    List<Invoice> getInvoicesByClient(Long clientId);

	List<Invoice> getInvoicesByStatus(String status);
}
