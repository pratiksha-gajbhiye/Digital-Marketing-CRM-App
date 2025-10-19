package com.clientAndEmpApp.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.clientAndEmpApp.model.Client;

public interface ClientRepository extends JpaRepository<Client, Long> {
    boolean existsByClientId(String clientId);
}
