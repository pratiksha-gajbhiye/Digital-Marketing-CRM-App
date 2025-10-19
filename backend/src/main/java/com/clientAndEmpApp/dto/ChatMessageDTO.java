package com.clientAndEmpApp.dto;

import lombok.Data;


import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChatMessageDTO {
    private String sender;
    private String receiver;
    private String content;
    private String type; // MESSAGE, FILE
	
    public ChatMessageDTO() {
		super();
	}

	public ChatMessageDTO(String sender, String receiver, String content, String type) {
		super();
		this.sender = sender;
		this.receiver = receiver;
		this.content = content;
		this.type = type;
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

	public String getContent() {
		return content;
	}

	public void setContent(String content) {
		this.content = content;
	}

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}



}
