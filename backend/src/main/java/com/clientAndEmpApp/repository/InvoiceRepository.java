package com.clientAndEmpApp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.clientAndEmpApp.model.Invoice;

public interface InvoiceRepository extends JpaRepository<Invoice, Long> {

    List<Invoice> findByClientId(Long clientId); // Get all invoices for a client

	Optional<Invoice> findTopByOrderByIdDesc();
    List<Invoice> findByStatus(String status); // <-- add this

}