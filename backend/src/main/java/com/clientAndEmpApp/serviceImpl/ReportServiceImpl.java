package com.clientAndEmpApp.serviceImpl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.clientAndEmpApp.dto.ReportDTO;

import jakarta.persistence.EntityManager;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final EntityManager entityManager;

    
    public ReportServiceImpl(EntityManager entityManager) {
		super();
		this.entityManager = entityManager;
	}

	@Override
    public List getClientCampaignPerformance() {
        String sql = "SELECT new com.example.dto.ReportDTO(c.name, COUNT(cm.id)) " +
                     "FROM Campaign cm JOIN cm.client c GROUP BY c.name";
        return entityManager.createQuery(sql, ReportDTO.class).getResultList();
    }

    @Override
    public List<ReportDTO> getRevenuePerClient() {
        String sql = "SELECT new com.example.dto.ReportDTO(c.name, SUM(cm.revenue)) " +
                     "FROM Campaign cm JOIN cm.client c GROUP BY c.name";
        return entityManager.createQuery(sql, ReportDTO.class).getResultList();
    }

    @Override
    public List<ReportDTO> getCampaignROI() {
        String sql = "SELECT new com.example.dto.ReportDTO(cm.name, (cm.revenue - cm.cost) / cm.cost * 100.0) " +
                     "FROM Campaign cm";
        return entityManager.createQuery(sql, ReportDTO.class).getResultList();
    }

    @Override
    public List<ReportDTO> getLeadConversionStats() {
        String sql = "SELECT new com.example.dto.ReportDTO(c.name, COUNT(l.id)) " +
                     "FROM Lead l JOIN l.campaign c WHERE l.converted = true GROUP BY c.name";
        return entityManager.createQuery(sql, ReportDTO.class).getResultList();
    }
}
