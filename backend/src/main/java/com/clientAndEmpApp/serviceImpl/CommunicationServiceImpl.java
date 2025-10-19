package com.clientAndEmpApp.serviceImpl;

import com.clientAndEmpApp.dto.ChatMessageDTO;
import com.clientAndEmpApp.model.Client;
import com.clientAndEmpApp.model.Communication;
import com.clientAndEmpApp.repository.ClientRepository;
import com.clientAndEmpApp.repository.CommunicationRepository;
import com.clientAndEmpApp.service.CommunicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;


@Service
public class CommunicationServiceImpl implements CommunicationService {

    private final CommunicationRepository communicationRepository;
    private final ClientRepository clientRepository;

    public CommunicationServiceImpl(CommunicationRepository communicationRepository,
                                    ClientRepository clientRepository) {
        this.communicationRepository = communicationRepository;
        this.clientRepository = clientRepository;
    }

    @Override
    public Communication saveMessage(ChatMessageDTO dto) {
        Communication c = new Communication();
        c.setSender(dto.getSender());
        c.setReceiver(dto.getReceiver());
        c.setMessage(dto.getContent());
        c.setSentAt(LocalDateTime.now());
        return communicationRepository.save(c);
    }

    @Override
    public List<Communication> getChatHistory(String user1, String user2) {
        return communicationRepository
                .findBySenderAndReceiverOrReceiverAndSenderOrderBySentAtAsc(
                        user1, user2, user1, user2);
    }

    @Override
    public Communication uploadFile(MultipartFile file, String sender, String receiver) throws IOException {
        Communication communication = new Communication();
        communication.setSender(sender);
        communication.setReceiver(receiver);
        communication.setFileName(file.getOriginalFilename());
        communication.setFileType(file.getContentType());
        communication.setFileData(file.getBytes());
        communication.setSentAt(LocalDateTime.now());
        return communicationRepository.save(communication);
    }

    @Override
    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }

    @Override
    public Client uploadProfilePic(Long clientId, MultipartFile file) throws IOException {
        Client client = clientRepository.findById(clientId).orElseThrow();
        String base64 = "data:" + file.getContentType() + ";base64," + Base64.getEncoder().encodeToString(file.getBytes());
//        client.setProfilePic(base64);
        return clientRepository.save(client);
    }
}
