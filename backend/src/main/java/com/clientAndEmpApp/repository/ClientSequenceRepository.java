package com.clientAndEmpApp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.clientAndEmpApp.model.ClientSequence;

public interface ClientSequenceRepository extends JpaRepository<ClientSequence, Integer> {
}
