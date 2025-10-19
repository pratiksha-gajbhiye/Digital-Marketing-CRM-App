package com.clientAndEmpApp.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.clientAndEmpApp.model.Performance;

import java.time.LocalDate;
import java.util.Optional;

import java.util.List;

public interface PerformanceRepository extends JpaRepository<Performance, Long> {
    List<Performance> findByCategory(String category);
}
