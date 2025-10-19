package com.clientAndEmpApp.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.clientAndEmpApp.dto.PerformanceDTO;
import com.clientAndEmpApp.model.Performance;
import com.clientAndEmpApp.repository.PerformanceRepository;
import com.clientAndEmpApp.service.PerformanceService;

@Service
public class PerformanceServiceImpl implements PerformanceService {

    private final PerformanceRepository repository;

    public PerformanceServiceImpl(PerformanceRepository repository) {
        this.repository = repository;
    }

    private PerformanceDTO mapToDTO(Performance perf) {
        PerformanceDTO dto = new PerformanceDTO();
        dto.setId(perf.getId());
        dto.setCampaignName(perf.getCampaignName());
        dto.setCategory(perf.getCategory());
        dto.setImpressions(perf.getImpressions());
        dto.setClicks(perf.getClicks());
        dto.setCtr(perf.getCtr());
        dto.setCpl(perf.getCpl());
        dto.setCpa(perf.getCpa());
        dto.setKeywordRank(perf.getKeywordRank());
        dto.setBacklinks(perf.getBacklinks());
        dto.setOrganicTraffic(perf.getOrganicTraffic());
        dto.setEngagement(perf.getEngagement());
        dto.setFollowers(perf.getFollowers());
        dto.setReach(perf.getReach());
        dto.setOpenRate(perf.getOpenRate());
        dto.setEmailCtr(perf.getEmailCtr());
        dto.setUnsubscribes(perf.getUnsubscribes());
        dto.setCreatedAt(perf.getCreatedAt());
        return dto;
    }

    private Performance mapToEntity(PerformanceDTO dto) {
        Performance perf = new Performance();
        perf.setId(dto.getId());
        perf.setCampaignName(dto.getCampaignName());
        perf.setCategory(dto.getCategory());
        perf.setImpressions(dto.getImpressions());
        perf.setClicks(dto.getClicks());
        perf.setCtr(dto.getCtr());
        perf.setCpl(dto.getCpl());
        perf.setCpa(dto.getCpa());
        perf.setKeywordRank(dto.getKeywordRank());
        perf.setBacklinks(dto.getBacklinks());
        perf.setOrganicTraffic(dto.getOrganicTraffic());
        perf.setEngagement(dto.getEngagement());
        perf.setFollowers(dto.getFollowers());
        perf.setReach(dto.getReach());
        perf.setOpenRate(dto.getOpenRate());
        perf.setEmailCtr(dto.getEmailCtr());
        perf.setUnsubscribes(dto.getUnsubscribes());
        perf.setCreatedAt(dto.getCreatedAt());
        return perf;
    }

    @Override
    public PerformanceDTO createPerformance(PerformanceDTO dto) {
        Performance perf = mapToEntity(dto);
        return mapToDTO(repository.save(perf));
    }

    @Override
    public List<PerformanceDTO> getAllPerformances() {
        return repository.findAll().stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public PerformanceDTO getPerformanceById(Long id) {
        return repository.findById(id).map(this::mapToDTO).orElse(null);
    }

    @Override
    public List<PerformanceDTO> getByCategory(String category) {
        return repository.findByCategory(category).stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Override
    public void deletePerformance(Long id) {
        repository.deleteById(id);
    }

    public Performance updatePerformance(Long id, Performance updatedPerf) {
        return repository.findById(id).map(perf -> {
            perf.setCampaignName(updatedPerf.getCampaignName());
            perf.setCategory(updatedPerf.getCategory());
            perf.setImpressions(updatedPerf.getImpressions());
            perf.setClicks(updatedPerf.getClicks());
            perf.setCtr(updatedPerf.getCtr());
            perf.setCpl(updatedPerf.getCpl());
            perf.setCpa(updatedPerf.getCpa());
            perf.setKeywordRank(updatedPerf.getKeywordRank());
            perf.setBacklinks(updatedPerf.getBacklinks());
            perf.setOrganicTraffic(updatedPerf.getOrganicTraffic());
            perf.setEngagement(updatedPerf.getEngagement());
            perf.setFollowers(updatedPerf.getFollowers());
            perf.setReach(updatedPerf.getReach());
            perf.setOpenRate(updatedPerf.getOpenRate());
            perf.setEmailCtr(updatedPerf.getEmailCtr());
            perf.setUnsubscribes(updatedPerf.getUnsubscribes());
            return repository.save(perf);
        }).orElseThrow(() -> new RuntimeException("Performance not found with id " + id));
    }
}
