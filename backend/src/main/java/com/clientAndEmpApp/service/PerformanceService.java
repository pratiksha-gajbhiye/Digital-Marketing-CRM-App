package com.clientAndEmpApp.service;


import java.util.List;

import com.clientAndEmpApp.dto.PerformanceDTO;
import com.clientAndEmpApp.model.Performance;


public interface PerformanceService {
    PerformanceDTO createPerformance(PerformanceDTO dto);
    List<PerformanceDTO> getAllPerformances();
    PerformanceDTO getPerformanceById(Long id);
    List<PerformanceDTO> getByCategory(String category);
    void deletePerformance(Long id);
	Performance updatePerformance(Long id, Performance updatedPerf);
}
