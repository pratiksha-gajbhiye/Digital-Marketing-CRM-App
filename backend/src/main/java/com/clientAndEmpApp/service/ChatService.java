package com.clientAndEmpApp.service;

import java.util.List;
import java.util.Map;

public interface ChatService {
    Map<String, Object> chat(String message, String sessionName);
    List<List<String>> getHistory(String sessionName);
    List<String> getSessions();
    void renameSession(String oldName, String newName);
    void deleteSession(String sessionName);
    String createNewSession();
}
