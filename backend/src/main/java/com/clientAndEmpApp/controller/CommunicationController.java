package com.clientAndEmpApp.controller;


import com.clientAndEmpApp.dto.ChatMessageDTO;
import com.clientAndEmpApp.model.Client;
import com.clientAndEmpApp.model.Communication;
import com.clientAndEmpApp.service.CommunicationService;
import com.clientAndEmpApp.config.PresenceTracker;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/communications")
@RequiredArgsConstructor
public class CommunicationController {

    private final CommunicationService communicationService;
    private final SimpMessagingTemplate messagingTemplate;
    private final PresenceTracker presenceTracker;

    
    
    public CommunicationController(CommunicationService communicationService, SimpMessagingTemplate messagingTemplate,
			PresenceTracker presenceTracker) {
		super();
		this.communicationService = communicationService;
		this.messagingTemplate = messagingTemplate;
		this.presenceTracker = presenceTracker;
	}

	@PostMapping("/message")
    public Communication sendMessageRest(@RequestBody ChatMessageDTO dto) {
        Communication saved = communicationService.saveMessage(dto);
        // broadcast to topic for simplicity
        messagingTemplate.convertAndSend("/topic/messages", saved);
        return saved;
    }

    @MessageMapping("/sendMessage") // from WebSocket clients
    public void sendMessageWs(ChatMessageDTO dto) {
        Communication saved = communicationService.saveMessage(dto);
        messagingTemplate.convertAndSend("/topic/messages", saved);
    }

    @GetMapping("/history/{sender}/{receiver}")
    public List<Communication> getChatHistory(@PathVariable String sender, @PathVariable String receiver) {
        return communicationService.getChatHistory(sender, receiver);
    }

    @PostMapping("/upload")
    public Communication uploadFile(@RequestParam("file") MultipartFile file,
                                    @RequestParam("sender") String sender,
                                    @RequestParam("receiver") String receiver) throws IOException {
        Communication comm = communicationService.uploadFile(file, sender, receiver);
        messagingTemplate.convertAndSend("/topic/messages", comm);
        return comm;
    }

    @GetMapping("/online")
    public Set<String> getOnlineUsers() {
        return presenceTracker.getOnlineUsers();
    }

    @GetMapping("/clients")
    public List<Client> getAllClients() {
        return communicationService.getAllClients();
    }

    @PostMapping("/clients/profilePic")
    public Client uploadProfilePic(@RequestParam Long clientId, @RequestParam("file") MultipartFile file) throws IOException {
        return communicationService.uploadProfilePic(clientId, file);
    }
}
