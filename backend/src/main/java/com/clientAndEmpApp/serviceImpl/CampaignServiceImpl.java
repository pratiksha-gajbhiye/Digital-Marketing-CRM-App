package com.clientAndEmpApp.serviceImpl;


import com.clientAndEmpApp.model.Campaign;
import com.clientAndEmpApp.repository.CampaignRepository;
import com.clientAndEmpApp.service.CampaignService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CampaignServiceImpl implements CampaignService {

    private final CampaignRepository campaignRepository;

    
    
    public CampaignServiceImpl(CampaignRepository campaignRepository) {
		super();
		this.campaignRepository = campaignRepository;
	}

	@Override
    public Campaign createCampaign(Campaign campaign) {
        return campaignRepository.save(campaign);
    }

    @Override
    public Campaign updateCampaign(Long id, Campaign campaign) {
        Campaign existing = campaignRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Campaign not found with id " + id));
        existing.setCampaignName(campaign.getCampaignName());
        existing.setType(campaign.getType());
        existing.setPlatforms(campaign.getPlatforms());
        existing.setStartDate(campaign.getStartDate());
        existing.setEndDate(campaign.getEndDate());
        existing.setBudget(campaign.getBudget());
        existing.setObjective(campaign.getObjective());
        existing.setKpis(campaign.getKpis());
        existing.setAssignedEmployeeIds(campaign.getAssignedEmployeeIds());

        return campaignRepository.save(existing);
    }

    public void softDeleteCampaign(Long id) {
        Campaign campaign = campaignRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Campaign not found"));
        campaign.setDeleted(true);
        campaignRepository.save(campaign);
    }


    @Override
    public Campaign getCampaignById(Long id) {
        return campaignRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Campaign not found with id " + id));
    }

    @Override
    public List<Campaign> getAllCampaigns() {
        return campaignRepository.findByDeletedFalse();
    }

}
