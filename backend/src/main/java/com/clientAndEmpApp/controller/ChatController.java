package com.clientAndEmpApp.controller;

import org.springframework.web.bind.annotation.*;

import com.clientAndEmpApp.dto.ChatRequest;
import com.clientAndEmpApp.dto.RenameRequest;
import com.clientAndEmpApp.dto.SessionRequest;
import com.clientAndEmpApp.service.ChatService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bot") // changed from /api/chat
@CrossOrigin(origins = "http://localhost:3000")
public class ChatController {

    private final ChatService service;

    public ChatController(ChatService service) {
        this.service = service;
    }

    @PostMapping("/chat")
    public Map<String, Object> chat(@RequestBody ChatRequest request) {
        return service.chat(request.getMessage(), request.getSession());
    }

    @GetMapping("/history/{sessionName}")
    public List<List<String>> history(@PathVariable String sessionName) {
        return service.getHistory(sessionName);
    }

    @GetMapping("/sessions_list")
    public List<String> sessionsList() {
        return service.getSessions();
    }

    @PostMapping("/rename_session")
    public Map<String, Object> renameSession(@RequestBody RenameRequest req) {
        service.renameSession(req.getOldName(), req.getNewName());
        return Map.of("success", true);
    }

    @PostMapping("/delete_session")
    public Map<String, Object> deleteSession(@RequestBody SessionRequest req) {
        service.deleteSession(req.getSessionName());
        return Map.of("success", true);
    }

    @PostMapping("/new_session")
    public Map<String, Object> newSession() {
        return Map.of("session_name", service.createNewSession());
    }
}
