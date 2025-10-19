package com.clientAndEmpApp.model;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;
    private String designation;
    private Double salary;
    private LocalDate joiningDate;
    private boolean deleted = false; // soft delete flag

    @ElementCollection
    private List<String> skills;

    @ManyToMany(mappedBy = "employeesAssigned")
    @JsonIgnore                // <--- add this

    private List<Project> projects;

    // Optional: Attendance tracking (simple days attended)
    private Integer attendanceDays = 0;

    // Optional: Performance tracking (tasks completed)
    private Integer completedTasks = 0;

	public Employee() {
	}

	public Employee(Long id, String name, String email, String phone, String designation, Double salary,
			LocalDate joiningDate, boolean deleted, List<String> skills, List<Project> projects, Integer attendanceDays,
			Integer completedTasks) {
		super();
		this.id = id;
		this.name = name;
		this.email = email;
		this.phone = phone;
		this.designation = designation;
		this.salary = salary;
		this.joiningDate = joiningDate;
		this.deleted = deleted;
		this.skills = skills;
		this.projects = projects;
		this.attendanceDays = attendanceDays;
		this.completedTasks = completedTasks;
	}



	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public String getDesignation() {
		return designation;
	}

	public void setDesignation(String designation) {
		this.designation = designation;
	}

	public Double getSalary() {
		return salary;
	}

	public void setSalary(Double salary) {
		this.salary = salary;
	}

	public LocalDate getJoiningDate() {
		return joiningDate;
	}

	public void setJoiningDate(LocalDate joiningDate) {
		this.joiningDate = joiningDate;
	}

	public List<String> getSkills() {
		return skills;
	}

	public void setSkills(List<String> skills) {
		this.skills = skills;
	}

	public List<Project> getProjects() {
		return projects;
	}

	public void setProjects(List<Project> projects) {
		this.projects = projects;
	}

	public Integer getAttendanceDays() {
		return attendanceDays;
	}

	public void setAttendanceDays(Integer attendanceDays) {
		this.attendanceDays = attendanceDays;
	}

	public Integer getCompletedTasks() {
		return completedTasks;
	}

	public void setCompletedTasks(Integer completedTasks) {
		this.completedTasks = completedTasks;
	}

	public boolean isDeleted() {
		return deleted;
	}

	public void setDeleted(boolean deleted) {
		this.deleted = deleted;
	}




}
