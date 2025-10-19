package com.clientAndEmpApp.dto;

//LeadDTO.java

import com.clientAndEmpApp.enum1.LeadPriority;
import com.clientAndEmpApp.enum1.LeadSource;
import com.clientAndEmpApp.enum1.LeadStatus;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LeadDTO {
 private String name;
 private String contact;
 private String email;
 private LeadSource source;
 private LeadStatus status;
 private LeadPriority priority;
 private LocalDateTime followUpDate;
 private String notes;

 public LeadDTO() {
}

public LeadDTO(String name, String contact, String email, LeadSource source, LeadStatus status, LeadPriority priority,
		LocalDateTime followUpDate, String notes) {
	super();
	this.name = name;
	this.contact = contact;
	this.email = email;
	this.source = source;
	this.status = status;
	this.priority = priority;
	this.followUpDate = followUpDate;
	this.notes = notes;
}

public String getName() {
	return name;
}

public void setName(String name) {
	this.name = name;
}

public String getContact() {
	return contact;
}

public void setContact(String contact) {
	this.contact = contact;
}

public String getEmail() {
	return email;
}

public void setEmail(String email) {
	this.email = email;
}

public LeadSource getSource() {
	return source;
}

public void setSource(LeadSource source) {
	this.source = source;
}

public LeadStatus getStatus() {
	return status;
}

public void setStatus(LeadStatus status) {
	this.status = status;
}

public LeadPriority getPriority() {
	return priority;
}

public void setPriority(LeadPriority priority) {
	this.priority = priority;
}

public LocalDateTime getFollowUpDate() {
	return followUpDate;
}

public void setFollowUpDate(LocalDateTime followUpDate) {
	this.followUpDate = followUpDate;
}

public String getNotes() {
	return notes;
}

public void setNotes(String notes) {
	this.notes = notes;
}





}
