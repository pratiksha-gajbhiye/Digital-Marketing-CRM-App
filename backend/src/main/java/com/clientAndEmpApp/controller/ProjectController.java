package com.clientAndEmpApp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.clientAndEmpApp.model.Project;
import com.clientAndEmpApp.service.ProjectService;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    @GetMapping
    public List<Project> getAll() { return projectService.getAllProjects(); }

    @PostMapping
    public Project create(@RequestBody Project project) { return projectService.createProject(project); }

    @PutMapping("/{id}")
    public Project update(@PathVariable Long id, @RequestBody Project project) { return projectService.updateProject(id, project); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { projectService.deleteProject(id); }

    @GetMapping("/{id}")
    public Project getById(@PathVariable Long id) { return projectService.getProjectById(id); }
}
