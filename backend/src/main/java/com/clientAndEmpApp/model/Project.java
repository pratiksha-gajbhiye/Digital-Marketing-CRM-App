package com.clientAndEmpApp.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import com.clientAndEmpApp.enum1.Status;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String projectName;
    private String clientName;
    private String description;
    private boolean deleted = false; // soft delete flag

    @ManyToMany
    @JoinTable(
            name = "project_employee",
            
            joinColumns = @JoinColumn(name = "project_id"),
            inverseJoinColumns = @JoinColumn(name = "employee_id")
    )
    private List<Employee> employeesAssigned;

    @Enumerated(EnumType.STRING)
    private Status status = Status.ONGOING;

    private LocalDate deadline;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    @JoinColumn(name = "project_id") // maps milestone to this project
    private List<Milestone> milestones = new ArrayList<>();

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<ProjectFile> files;

	public Project() {
	}

	

	public Project(Long id, String projectName, String clientName, String description, boolean deleted,
			List<Employee> employeesAssigned, Status status, LocalDate deadline, List<Milestone> milestones,
			List<ProjectFile> files) {
		super();
		this.id = id;
		this.projectName = projectName;
		this.clientName = clientName;
		this.description = description;
		this.deleted = deleted;
		this.employeesAssigned = employeesAssigned;
		this.status = status;
		this.deadline = deadline;
		this.milestones = milestones;
		this.files = files;
	}



	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getProjectName() {
		return projectName;
	}

	public void setProjectName(String projectName) {
		this.projectName = projectName;
	}

	public String getClientName() {
		return clientName;
	}

	public void setClientName(String clientName) {
		this.clientName = clientName;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public List<Employee> getEmployeesAssigned() {
		return employeesAssigned;
	}

	public void setEmployeesAssigned(List<Employee> employeesAssigned) {
		this.employeesAssigned = employeesAssigned;
	}

	public Status getStatus() {
		return status;
	}

	public void setStatus(Status status) {
		this.status = status;
	}

	public LocalDate getDeadline() {
		return deadline;
	}

	public void setDeadline(LocalDate deadline) {
		this.deadline = deadline;
	}

	public List<Milestone> getMilestones() {
		return milestones;
	}

	public void setMilestones(List<Milestone> milestones) {
		this.milestones = milestones;
	}

	public List<ProjectFile> getFiles() {
		return files;
	}

	public void setFiles(List<ProjectFile> files) {
		this.files = files;
	}



	public boolean isDeleted() {
		return deleted;
	}



	public void setDeleted(boolean deleted) {
		this.deleted = deleted;
	}
	
	

   
}
