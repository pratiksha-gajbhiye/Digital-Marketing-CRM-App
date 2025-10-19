package com.clientAndEmpApp.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Communication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sender;      // user / client
    private String receiver;    // user / client
    private String message;     // chat message

    private String fileName;
    private String fileType;

    @Lob
    @Column(length = 10_000_000)
    private byte[] fileData;

    private LocalDateTime sentAt;
    private String profilePic; // base64 or URL

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;
    private boolean deleted = false; // soft delete flag

	public Communication() {
		super();
	}

	public Communication(Long id, String sender, String receiver, String message, String fileName, String fileType,
			byte[] fileData, LocalDateTime sentAt, String profilePic, Client client, boolean deleted) {
		super();
		this.id = id;
		this.sender = sender;
		this.receiver = receiver;
		this.message = message;
		this.fileName = fileName;
		this.fileType = fileType;
		this.fileData = fileData;
		this.sentAt = sentAt;
		this.profilePic = profilePic;
		this.client = client;
		this.deleted = deleted;
	}








	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getSender() {
		return sender;
	}

	public void setSender(String sender) {
		this.sender = sender;
	}

	public String getReceiver() {
		return receiver;
	}

	public void setReceiver(String receiver) {
		this.receiver = receiver;
	}

	public String getMessage() {
		return message;
	}

	public void setMessage(String message) {
		this.message = message;
	}

	public String getFileName() {
		return fileName;
	}

	public void setFileName(String fileName) {
		this.fileName = fileName;
	}

	public String getFileType() {
		return fileType;
	}

	public void setFileType(String fileType) {
		this.fileType = fileType;
	}

	public byte[] getFileData() {
		return fileData;
	}

	public void setFileData(byte[] fileData) {
		this.fileData = fileData;
	}

	public LocalDateTime getSentAt() {
		return sentAt;
	}

	public void setSentAt(LocalDateTime sentAt) {
		this.sentAt = sentAt;
	}

	public Client getClient() {
		return client;
	}

	public void setClient(Client client) {
		this.client = client;
	}



	public String getProfilePic() {
		return profilePic;
	}



	public void setProfilePic(String profilePic) {
		this.profilePic = profilePic;
	}


	

}




