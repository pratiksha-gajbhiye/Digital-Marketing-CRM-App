package com.clientAndEmpApp.dto;


import java.time.LocalDate;
import java.util.List;

import com.clientAndEmpApp.enum1.CampaignType;
import com.clientAndEmpApp.enum1.PlatformType;


public class CampaignDTO {
    private String campaignName;
    private CampaignType type;
    private List<PlatformType> platforms;
    private LocalDate startDate;
    private LocalDate endDate;
    private Double budget;
    private String objective;
    private String kpis;
    private List<Long> assignedEmployeeIds;
	
    public CampaignDTO() {
	}

	public CampaignDTO(String campaignName, CampaignType type, List<PlatformType> platforms, LocalDate startDate,
			LocalDate endDate, Double budget, String objective, String kpis, List<Long> assignedEmployeeIds) {
		super();
		this.campaignName = campaignName;
		this.type = type;
		this.platforms = platforms;
		this.startDate = startDate;
		this.endDate = endDate;
		this.budget = budget;
		this.objective = objective;
		this.kpis = kpis;
		this.assignedEmployeeIds = assignedEmployeeIds;
	}

	public String getCampaignName() {
		return campaignName;
	}

	public void setCampaignName(String campaignName) {
		this.campaignName = campaignName;
	}

	public CampaignType getType() {
		return type;
	}

	public void setType(CampaignType type) {
		this.type = type;
	}

	public List<PlatformType> getPlatforms() {
		return platforms;
	}

	public void setPlatforms(List<PlatformType> platforms) {
		this.platforms = platforms;
	}

	public LocalDate getStartDate() {
		return startDate;
	}

	public void setStartDate(LocalDate startDate) {
		this.startDate = startDate;
	}

	public LocalDate getEndDate() {
		return endDate;
	}

	public void setEndDate(LocalDate endDate) {
		this.endDate = endDate;
	}

	public Double getBudget() {
		return budget;
	}

	public void setBudget(Double budget) {
		this.budget = budget;
	}

	public String getObjective() {
		return objective;
	}

	public void setObjective(String objective) {
		this.objective = objective;
	}

	public String getKpis() {
		return kpis;
	}

	public void setKpis(String kpis) {
		this.kpis = kpis;
	}

	public List<Long> getAssignedEmployeeIds() {
		return assignedEmployeeIds;
	}

	public void setAssignedEmployeeIds(List<Long> assignedEmployeeIds) {
		this.assignedEmployeeIds = assignedEmployeeIds;
	}



}
