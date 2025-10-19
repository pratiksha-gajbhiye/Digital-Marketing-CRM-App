package com.clientAndEmpApp.dto;

public class ChatRequest {
    private String message;
    private String session;

    // Getters & Setters
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getSession() { return session; }
    public void setSession(String session) { this.session = session; }
}
