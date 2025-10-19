package com.clientAndEmpApp.model;


import jakarta.persistence.*;
import java.util.Date;

@Entity
public class Performance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String campaignName;
    private String category; // AD, SEO, SOCIAL, EMAIL

    // Ad Metrics
    private Long impressions;
    private Long clicks;
    private Double ctr;  // Click-through-rate
    private Double cpl;  // Cost per Lead
    private Double cpa;  // Cost per Acquisition

    // SEO Metrics
    private Integer keywordRank;
    private Integer backlinks;
    private Long organicTraffic;

    // Social Media Metrics
    private Long engagement;
    private Long followers;
    private Long reach;

    // Email Campaigns
    private Double openRate;
    private Double emailCtr;
    private Long unsubscribes;

    @Temporal(TemporalType.TIMESTAMP)
    private Date createdAt = new Date();

    // getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCampaignName() { return campaignName; }
    public void setCampaignName(String campaignName) { this.campaignName = campaignName; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public Long getImpressions() { return impressions; }
    public void setImpressions(Long impressions) { this.impressions = impressions; }

    public Long getClicks() { return clicks; }
    public void setClicks(Long clicks) { this.clicks = clicks; }

    public Double getCtr() { return ctr; }
    public void setCtr(Double ctr) { this.ctr = ctr; }

    public Double getCpl() { return cpl; }
    public void setCpl(Double cpl) { this.cpl = cpl; }

    public Double getCpa() { return cpa; }
    public void setCpa(Double cpa) { this.cpa = cpa; }

    public Integer getKeywordRank() { return keywordRank; }
    public void setKeywordRank(Integer keywordRank) { this.keywordRank = keywordRank; }

    public Integer getBacklinks() { return backlinks; }
    public void setBacklinks(Integer backlinks) { this.backlinks = backlinks; }

    public Long getOrganicTraffic() { return organicTraffic; }
    public void setOrganicTraffic(Long organicTraffic) { this.organicTraffic = organicTraffic; }

    public Long getEngagement() { return engagement; }
    public void setEngagement(Long engagement) { this.engagement = engagement; }

    public Long getFollowers() { return followers; }
    public void setFollowers(Long followers) { this.followers = followers; }

    public Long getReach() { return reach; }
    public void setReach(Long reach) { this.reach = reach; }

    public Double getOpenRate() { return openRate; }
    public void setOpenRate(Double openRate) { this.openRate = openRate; }

    public Double getEmailCtr() { return emailCtr; }
    public void setEmailCtr(Double emailCtr) { this.emailCtr = emailCtr; }

    public Long getUnsubscribes() { return unsubscribes; }
    public void setUnsubscribes(Long unsubscribes) { this.unsubscribes = unsubscribes; }

    public Date getCreatedAt() { return createdAt; }
    public void setCreatedAt(Date createdAt) { this.createdAt = createdAt; }
}
