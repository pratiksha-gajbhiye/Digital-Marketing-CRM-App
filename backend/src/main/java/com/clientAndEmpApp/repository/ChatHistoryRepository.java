package com.clientAndEmpApp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.clientAndEmpApp.model.ChatHistory;

import java.util.List;

public interface ChatHistoryRepository extends JpaRepository<ChatHistory, Long> {
    
    List<ChatHistory> findBySessionNameOrderByIdAsc(String sessionName);

    // ✅ Fixed query
    @Query("SELECT c.sessionName FROM ChatHistory c GROUP BY c.sessionName ORDER BY MAX(c.id) DESC")
    List<String> findAllSessions();

    @Query("SELECT c.sessionName FROM ChatHistory c GROUP BY c.sessionName ORDER BY MAX(c.id) DESC")
    List<String> findRecentSessions();
}
