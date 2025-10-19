package com.clientAndEmpApp.serviceImpl;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.clientAndEmpApp.model.Project;
import com.clientAndEmpApp.repository.ProjectRepository;
import com.clientAndEmpApp.service.ProjectService;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectServiceImpl implements ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    @Override
    public Project createProject(Project project) {
        return projectRepository.save(project);
    }

    @Override
    public Project updateProject(Long id, Project project) {
        Optional<Project> optional = projectRepository.findById(id);
        if (optional.isPresent()) {
            Project existing = optional.get();
//            existing.setName(project.getName());
            existing.setClientName(project.getClientName());
            existing.setDeadline(project.getDeadline());
            existing.setStatus(project.getStatus());
//            existing.setAssignedEmployees(project.getAssignedEmployees());
            return projectRepository.save(existing);
        }
        return null;
    }

    @Override
    public void deleteProject(Long id) {
        projectRepository.deleteById(id);
    }

    @Override
    public Project getProjectById(Long id) {
        return projectRepository.findById(id).orElse(null);
    }

    @Override
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }
}
