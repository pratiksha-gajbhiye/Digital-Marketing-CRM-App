package com.clientAndEmpApp.dto;


import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CommunicationDTO {
    private Long id;
    private String type;   // Call, Email, Meeting
    private String notes;
    private LocalDateTime communicationDate;
	
    public CommunicationDTO() {
	}

	public CommunicationDTO(Long id, String type, String notes, LocalDateTime communicationDate) {
		super();
		this.id = id;
		this.type = type;
		this.notes = notes;
		this.communicationDate = communicationDate;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	public String getNotes() {
		return notes;
	}

	public void setNotes(String notes) {
		this.notes = notes;
	}

	public LocalDateTime getCommunicationDate() {
		return communicationDate;
	}

	public void setCommunicationDate(LocalDateTime communicationDate) {
		this.communicationDate = communicationDate;
	}




}
