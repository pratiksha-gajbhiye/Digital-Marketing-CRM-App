package com.clientAndEmpApp.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectFile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;
    private String fileType;
    private boolean deleted = false; // soft delete flag

    @Lob
    private byte[] fileData;

    private String uploadedBy; // Employee or User

	public ProjectFile() {
	}

	

	public ProjectFile(Long id, String fileName, String fileType, boolean deleted, byte[] fileData, String uploadedBy) {
		super();
		this.id = id;
		this.fileName = fileName;
		this.fileType = fileType;
		this.deleted = deleted;
		this.fileData = fileData;
		this.uploadedBy = uploadedBy;
	}



	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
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

	public String getUploadedBy() {
		return uploadedBy;
	}

	public void setUploadedBy(String uploadedBy) {
		this.uploadedBy = uploadedBy;
	}



	public boolean isDeleted() {
		return deleted;
	}



	public void setDeleted(boolean deleted) {
		this.deleted = deleted;
	}




}
