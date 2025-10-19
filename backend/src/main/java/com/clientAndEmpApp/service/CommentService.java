package com.clientAndEmpApp.service;


import org.springframework.stereotype.Service;

import com.clientAndEmpApp.model.Comment;
import com.clientAndEmpApp.repository.CommentRepository;

import java.util.List;

@Service
public class CommentService {
    private final CommentRepository commentRepository;

    public CommentService(CommentRepository commentRepository) {
        this.commentRepository = commentRepository;
    }

    public Comment addComment(Comment comment) {
        return commentRepository.save(comment);
    }

    public List<Comment> getCommentsByTaskId(Long taskId) {
        return commentRepository.findByTaskId(taskId);
    }
    
    public void deleteComment(Long id) {
        Comment comment = commentRepository.findById(id).orElseThrow();
        comment.setDeleted(true);
        commentRepository.save(comment);
    }
}
