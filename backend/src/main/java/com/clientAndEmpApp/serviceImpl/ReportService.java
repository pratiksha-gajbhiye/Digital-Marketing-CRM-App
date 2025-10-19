package com.clientAndEmpApp.serviceImpl;

import java.util.List;

import com.clientAndEmpApp.dto.ReportDTO;

public interface ReportService {
    List<ReportDTO> getClientCampaignPerformance();
    List<ReportDTO> getRevenuePerClient();
    List<ReportDTO> getCampaignROI();
    List<ReportDTO> getLeadConversionStats();
}
