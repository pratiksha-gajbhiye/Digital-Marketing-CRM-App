package com.clientAndEmpApp.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.clientAndEmpApp.model.Comment;

public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByTaskId(Long taskId);
    List<Comment> findByTaskIdAndDeletedFalse(Long taskId);

}
