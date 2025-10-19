package com.clientAndEmpApp.dto;

import lombok.*;

import java.time.LocalDate;

import java.util.Date;

public class PerformanceDTO {
    private Long id;
    private String campaignName;
    private String category;

    private Long impressions;
    private Long clicks;
    private Double ctr;
    private Double cpl;
    private Double cpa;

    private Integer keywordRank;
    private Integer backlinks;
    private Long organicTraffic;

    private Long engagement;
    private Long followers;
    private Long reach;

    private Double openRate;
    private Double emailCtr;
    private Long unsubscribes;

    private Date createdAt;

    
    
	public PerformanceDTO() {
	}



	public PerformanceDTO(Long id, String campaignName, String category, Long impressions, Long clicks, Double ctr,
			Double cpl, Double cpa, Integer keywordRank, Integer backlinks, Long organicTraffic, Long engagement,
			Long followers, Long reach, Double openRate, Double emailCtr, Long unsubscribes, Date createdAt) {
		super();
		this.id = id;
		this.campaignName = campaignName;
		this.category = category;
		this.impressions = impressions;
		this.clicks = clicks;
		this.ctr = ctr;
		this.cpl = cpl;
		this.cpa = cpa;
		this.keywordRank = keywordRank;
		this.backlinks = backlinks;
		this.organicTraffic = organicTraffic;
		this.engagement = engagement;
		this.followers = followers;
		this.reach = reach;
		this.openRate = openRate;
		this.emailCtr = emailCtr;
		this.unsubscribes = unsubscribes;
		this.createdAt = createdAt;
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



	public String getCategory() {
		return category;
	}



	public void setCategory(String category) {
		this.category = category;
	}



	public Long getImpressions() {
		return impressions;
	}



	public void setImpressions(Long impressions) {
		this.impressions = impressions;
	}



	public Long getClicks() {
		return clicks;
	}



	public void setClicks(Long clicks) {
		this.clicks = clicks;
	}



	public Double getCtr() {
		return ctr;
	}



	public void setCtr(Double ctr) {
		this.ctr = ctr;
	}



	public Double getCpl() {
		return cpl;
	}



	public void setCpl(Double cpl) {
		this.cpl = cpl;
	}



	public Double getCpa() {
		return cpa;
	}



	public void setCpa(Double cpa) {
		this.cpa = cpa;
	}



	public Integer getKeywordRank() {
		return keywordRank;
	}



	public void setKeywordRank(Integer keywordRank) {
		this.keywordRank = keywordRank;
	}



	public Integer getBacklinks() {
		return backlinks;
	}



	public void setBacklinks(Integer backlinks) {
		this.backlinks = backlinks;
	}



	public Long getOrganicTraffic() {
		return organicTraffic;
	}



	public void setOrganicTraffic(Long organicTraffic) {
		this.organicTraffic = organicTraffic;
	}



	public Long getEngagement() {
		return engagement;
	}



	public void setEngagement(Long engagement) {
		this.engagement = engagement;
	}



	public Long getFollowers() {
		return followers;
	}



	public void setFollowers(Long followers) {
		this.followers = followers;
	}



	public Long getReach() {
		return reach;
	}



	public void setReach(Long reach) {
		this.reach = reach;
	}



	public Double getOpenRate() {
		return openRate;
	}



	public void setOpenRate(Double openRate) {
		this.openRate = openRate;
	}



	public Double getEmailCtr() {
		return emailCtr;
	}



	public void setEmailCtr(Double emailCtr) {
		this.emailCtr = emailCtr;
	}



	public Long getUnsubscribes() {
		return unsubscribes;
	}



	public void setUnsubscribes(Long unsubscribes) {
		this.unsubscribes = unsubscribes;
	}



	public Date getCreatedAt() {
		return createdAt;
	}



	public void setCreatedAt(Date createdAt) {
		this.createdAt = createdAt;
	}

    
    
    
}
