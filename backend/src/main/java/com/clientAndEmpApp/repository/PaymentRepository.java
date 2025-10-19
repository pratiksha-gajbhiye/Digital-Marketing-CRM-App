package com.clientAndEmpApp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.clientAndEmpApp.model.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {}


