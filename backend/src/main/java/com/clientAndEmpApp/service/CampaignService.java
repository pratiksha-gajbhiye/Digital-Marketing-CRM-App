package com.clientAndEmpApp.service;

import com.clientAndEmpApp.model.Campaign;
import java.util.List;

public interface CampaignService {
    Campaign createCampaign(Campaign campaign);
    Campaign updateCampaign(Long id, Campaign campaign);
	void softDeleteCampaign(Long id);
    Campaign getCampaignById(Long id);
    List<Campaign> getAllCampaigns();
}
