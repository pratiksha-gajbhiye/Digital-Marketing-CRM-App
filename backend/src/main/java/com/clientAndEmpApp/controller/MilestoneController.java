package com.clientAndEmpApp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.clientAndEmpApp.model.Milestone;
import com.clientAndEmpApp.model.Project;
import com.clientAndEmpApp.model.ProjectFile;
import com.clientAndEmpApp.repository.MilestoneRepository;
import com.clientAndEmpApp.repository.ProjectFileRepository;
import com.clientAndEmpApp.repository.ProjectRepository;
import com.clientAndEmpApp.service.MilestoneService;

@RestController
@RequestMapping("/api/milestones")
public class MilestoneController {

    @Autowired
    private MilestoneService milestoneService;

    @PostMapping("/project/{projectId}")
    public Milestone create(@PathVariable Long projectId, @RequestBody Milestone milestone) {
        return milestoneService.createMilestone(projectId, milestone);
    }

    @PutMapping("/{id}")
    public Milestone update(@PathVariable Long id, @RequestBody Milestone milestone) {
        return milestoneService.updateMilestone(id, milestone);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { milestoneService.deleteMilestone(id); }

    @GetMapping("/{id}")
    public Milestone getById(@PathVariable Long id) { return milestoneService.getMilestoneById(id); }

    @GetMapping("/project/{projectId}")
    public List<Milestone> getAllByProject(@PathVariable Long projectId) {
        return milestoneService.getAllMilestones(projectId);
    }
}
