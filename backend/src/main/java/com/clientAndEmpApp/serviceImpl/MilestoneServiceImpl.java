package com.clientAndEmpApp.serviceImpl;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.clientAndEmpApp.model.Milestone;
import com.clientAndEmpApp.model.Project;
import com.clientAndEmpApp.repository.MilestoneRepository;
import com.clientAndEmpApp.repository.ProjectRepository;
import com.clientAndEmpApp.service.MilestoneService;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class MilestoneServiceImpl implements MilestoneService {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private MilestoneRepository milestoneRepository;

    @Override
    public Milestone createMilestone(Long projectId, Milestone milestone) {
        Project project = projectRepository.findById(projectId).orElse(null);
        if (project == null) return null;

        if (project.getMilestones() == null) project.setMilestones(new ArrayList<>());
        project.getMilestones().add(milestone);
        projectRepository.save(project);

        return milestone;
    }

    @Override
    public Milestone updateMilestone(Long milestoneId, Milestone milestone) {
        Optional<Milestone> optional = milestoneRepository.findById(milestoneId);
        if (optional.isPresent()) {
            Milestone existing = optional.get();
//            existing.setName(milestone.getName());
            existing.setDescription(milestone.getDescription());
            existing.setDeadline(milestone.getDeadline());
            existing.setStatus(milestone.getStatus());
            return milestoneRepository.save(existing);
        }
        return null;
    }

    @Override
    public void deleteMilestone(Long milestoneId) {
        milestoneRepository.deleteById(milestoneId);
    }

    @Override
    public Milestone getMilestoneById(Long milestoneId) {
        return milestoneRepository.findById(milestoneId).orElse(null);
    }

    @Override
    public List<Milestone> getAllMilestones(Long projectId) {
        Project project = projectRepository.findById(projectId).orElse(null);
        if (project == null || project.getMilestones() == null) return new ArrayList<>();
        return project.getMilestones();
    }
}
