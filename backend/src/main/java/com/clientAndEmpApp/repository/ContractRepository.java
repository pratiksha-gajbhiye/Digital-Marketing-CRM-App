package com.clientAndEmpApp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.clientAndEmpApp.model.Contract;

public interface ContractRepository extends JpaRepository<Contract, Long> {
List<Contract> findByClientId(Long clientId);
List<Contract> findByStatus(String status);

}