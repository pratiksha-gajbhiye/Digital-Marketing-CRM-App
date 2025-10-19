package com.clientAndEmpApp.model;


import jakarta.persistence.*;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;

@Entity
@Table(name = "leads")
public class Lead {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name; // lead name
    private String email;
    private String phone;

    @Column(name = "source")
    private String leadSource; // Facebook Ads, Google Ads, Organic, Referral

    @Column(name = "status")
    private String status; // New, Contacted, Converted, Lost

    @Column(name = "priority")
    private String priority; // Hot, Warm, Cold

    @Column(name = "follow_up_schedule")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm")   // matches 2025-09-22T20:13

    private LocalDateTime followUpSchedule;

    @Column(columnDefinition = "TEXT")
    private String notes;

    private boolean deleted = false; // soft delete flag

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getLeadSource() { return leadSource; }
    public void setLeadSource(String leadSource) { this.leadSource = leadSource; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public LocalDateTime getFollowUpSchedule() { return followUpSchedule; }
    public void setFollowUpSchedule(LocalDateTime followUpSchedule) { this.followUpSchedule = followUpSchedule; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public boolean isDeleted() { return deleted; }
    public void setDeleted(boolean deleted) { this.deleted = deleted; }
}
