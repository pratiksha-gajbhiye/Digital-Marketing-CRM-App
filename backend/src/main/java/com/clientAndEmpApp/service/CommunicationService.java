package com.clientAndEmpApp.service;

import java.io.IOException;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.clientAndEmpApp.dto.ChatMessageDTO;
import com.clientAndEmpApp.model.Client;
import com.clientAndEmpApp.model.Communication;


public interface CommunicationService {
    Communication saveMessage(ChatMessageDTO dto);
    List<Communication> getChatHistory(String user1, String user2);
    Communication uploadFile(MultipartFile file, String sender, String receiver) throws IOException;
    List<Client> getAllClients();
    Client uploadProfilePic(Long clientId, MultipartFile file) throws IOException;
}
