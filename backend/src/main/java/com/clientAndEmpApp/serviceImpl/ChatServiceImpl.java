package com.clientAndEmpApp.serviceImpl;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.clientAndEmpApp.model.ChatHistory;
import com.clientAndEmpApp.repository.ChatHistoryRepository;
import com.clientAndEmpApp.service.ChatService;
import com.google.api.client.util.Value;

import org.springframework.http.*;
import java.time.Instant;
import java.util.*;

@Service
public class ChatServiceImpl implements ChatService {

    private final ChatHistoryRepository repo;
    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${deepseek.api.key}")
    private String apiKey;

    @Value("${deepseek.api.url}")
    private String apiUrl;

    public ChatServiceImpl(ChatHistoryRepository repo) {
        this.repo = repo;
    }

    @Override
    public Map<String, Object> chat(String message, String sessionName) {
        if (message == null || message.isBlank()) {
            return Map.of("reply", "Please enter a message.");
        }

        if (sessionName == null || sessionName.isBlank()) {
            sessionName = "Session_" + Instant.now().getEpochSecond();
        }

        List<ChatHistory> history = repo.findBySessionNameOrderByIdAsc(sessionName);
        List<Map<String, String>> messages = new ArrayList<>();

        messages.add(Map.of("role", "system", "content",
                "You are a professional digital marketing AI assistant. Respond clearly with markdown formatting (headings, bold, bullet points)."));

        for (ChatHistory ch : history) {
            messages.add(Map.of("role", "user", "content", ch.getUserMessage()));
            messages.add(Map.of("role", "assistant", "content", ch.getBotResponse()));
        }
        messages.add(Map.of("role", "user", "content", message));

        Map<String, Object> payload = Map.of("model", "deepseek/deepseek-chat", "messages", messages);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("Authorization", "Bearer " + apiKey);

        HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(payload, headers);

        try {
            ResponseEntity<Map> response = restTemplate.exchange(apiUrl, HttpMethod.POST, requestEntity, Map.class);
            Map data = (Map) response.getBody();
            Map choice = (Map) ((List) data.get("choices")).get(0);
            Map msg = (Map) choice.get("message");
            String botReply = (String) msg.get("content");

            ChatHistory chat = new ChatHistory();
            chat.setSessionName(sessionName);
            chat.setUserMessage(message);
            chat.setBotResponse(botReply);
            repo.save(chat);

            return Map.of("reply", botReply);
        } catch (Exception e) {
            e.printStackTrace();
            return Map.of("reply", "⚠️ Error connecting to DeepSeek API.");
        }
    }

    @Override
    public List<List<String>> getHistory(String sessionName) {
        List<ChatHistory> chats = repo.findBySessionNameOrderByIdAsc(sessionName);
        List<List<String>> result = new ArrayList<>();
        for (ChatHistory ch : chats) {
            result.add(List.of(ch.getUserMessage(), ch.getBotResponse()));
        }
        return result;
    }

    @Override
    public List<String> getSessions() {
        return repo.findAllSessions();
    }

    @Override
    public void renameSession(String oldName, String newName) {
        List<ChatHistory> chats = repo.findBySessionNameOrderByIdAsc(oldName);
        for (ChatHistory ch : chats) {
            ch.setSessionName(newName);
        }
        repo.saveAll(chats);
    }

    @Override
    public void deleteSession(String sessionName) {
        List<ChatHistory> chats = repo.findBySessionNameOrderByIdAsc(sessionName);
        repo.deleteAll(chats);
    }

    @Override
    public String createNewSession() {
        return "Session_" + Instant.now().getEpochSecond();
    }
}
