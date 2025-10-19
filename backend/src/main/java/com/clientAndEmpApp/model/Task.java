package com.clientAndEmpApp.model;

import java.util.Date;
import java.util.List;

import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String status; // Pending, In-Progress, Completed
    private Date deadline;

    @ElementCollection
    private List<Long> assignedEmployeeIds; // List of employee IDs

    @ElementCollection
    private List<String> attachments; // URLs or filenames

    private Long projectId;

    private boolean deleted = false; // soft delete flag

	public Task() {
	}

	public Task(Long id, String title, String description, String status, Date deadline, List<Long> assignedEmployeeIds,
			List<String> attachments, Long projectId, boolean deleted) {
		super();
		this.id = id;
		this.title = title;
		this.description = description;
		this.status = status;
		this.deadline = deadline;
		this.assignedEmployeeIds = assignedEmployeeIds;
		this.attachments = attachments;
		this.projectId = projectId;
		this.deleted = deleted;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public Date getDeadline() {
		return deadline;
	}

	public void setDeadline(Date deadline) {
		this.deadline = deadline;
	}

	public List<Long> getAssignedEmployeeIds() {
		return assignedEmployeeIds;
	}

	public void setAssignedEmployeeIds(List<Long> assignedEmployeeIds) {
		this.assignedEmployeeIds = assignedEmployeeIds;
	}

	public List<String> getAttachments() {
		return attachments;
	}

	public void setAttachments(List<String> attachments) {
		this.attachments = attachments;
	}

	public Long getProjectId() {
		return projectId;
	}

	public void setProjectId(Long projectId) {
		this.projectId = projectId;
	}

	public boolean isDeleted() {
		return deleted;
	}

	public void setDeleted(boolean deleted) {
		this.deleted = deleted;
	}


	
}




