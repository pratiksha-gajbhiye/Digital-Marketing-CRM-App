package com.clientAndEmpApp.service;


import java.util.List;

import com.clientAndEmpApp.model.Milestone;

public interface MilestoneService {
    Milestone createMilestone(Long projectId, Milestone milestone);
    Milestone updateMilestone(Long milestoneId, Milestone milestone);
    void deleteMilestone(Long milestoneId);
    Milestone getMilestoneById(Long milestoneId);
    List<Milestone> getAllMilestones(Long projectId);
}
