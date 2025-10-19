package com.clientAndEmpApp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.clientAndEmpApp.model.Communication;


public interface CommunicationRepository extends JpaRepository<Communication, Long> {
	 // fetch chat history both directions ordered by sentAt
    List<Communication> findBySenderAndReceiverOrReceiverAndSenderOrderBySentAtAsc(
        String sender1, String receiver1, String sender2, String receiver2
    );

//	List<Communication> findChatHistory(String user1, String user2);
}