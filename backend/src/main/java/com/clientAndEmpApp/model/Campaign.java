package com.clientAndEmpApp.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

import com.clientAndEmpApp.enum1.CampaignType;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Campaign {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String campaignName;

    @Enumerated(EnumType.STRING)
    private CampaignType type; // Enum field
    
    @ElementCollection // store list of platforms like Google Ads, Meta Ads
    private List<String> platforms;

    private LocalDate startDate;

    private LocalDate endDate;

    private Double budget;

    @Column(length = 500)
    private String objective;

    @Column(length = 500)
    private String kpis; // Or store as JSON if needed

    @ElementCollection // 👈 new field to store employee IDs
    private List<Long> assignedEmployeeIds;
	
    private boolean deleted = false; // soft delete flag

    public Campaign() {
		super();
	}

	
	


	public Campaign(Long id, String campaignName, CampaignType type, List<String> platforms, LocalDate startDate,
			LocalDate endDate, Double budget, String objective, String kpis, List<Long> assignedEmployeeIds,
			boolean deleted) {
		super();
		this.id = id;
		this.campaignName = campaignName;
		this.type = type;
		this.platforms = platforms;
		this.startDate = startDate;
		this.endDate = endDate;
		this.budget = budget;
		this.objective = objective;
		this.kpis = kpis;
		this.assignedEmployeeIds = assignedEmployeeIds;
		this.deleted = deleted;
	}





	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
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



	public List<String> getPlatforms() {
		return platforms;
	}

	public void setPlatforms(List<String> platforms) {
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





	public boolean isDeleted() {
		return deleted;
	}





	public void setDeleted(boolean deleted) {
		this.deleted = deleted;
	}




}
