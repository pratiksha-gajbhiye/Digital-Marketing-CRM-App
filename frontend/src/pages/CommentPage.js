import React, { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider,
  Stack,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import { addComment, getCommentsByTaskId, deleteComment } from "../service/commentService";

const CommentPage = ({ taskId, userId }) => {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [attachments, setAttachments] = useState([]);

  // ✅ useCallback to avoid eslint warning
  const fetchComments = useCallback(async () => {
    try {
      const res = await getCommentsByTaskId(taskId);
      setComments(res.data);
    } catch (err) {
      console.error("Error fetching comments:", err);
    }
  }, [taskId]);

  useEffect(() => {
    if (taskId) {
      fetchComments();
    }
  }, [taskId, fetchComments]);

  const handleAddComment = async () => {
    if (!text.trim()) return;

    const newComment = {
      taskId,
      userId,
      text,
      attachments, // here you can later integrate file upload
    };

    try {
      await addComment(newComment);
      setText("");
      setAttachments([]);
      fetchComments();
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  const handleDeleteComment = async (id) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      try {
        await deleteComment(id);
        fetchComments();
      } catch (err) {
        console.error("Error deleting comment:", err);
      }
    }
  };

  return (
    <Box sx={{ marginLeft: "260px", padding: "24px 20px" }}>
      <Paper sx={{ p: 3, borderRadius: 3 }}>
        <Typography variant="h6" gutterBottom color="primary">
          Comments
        </Typography>

        {/* Comment input */}
        <Stack direction="row" spacing={2} mb={2}>
          <TextField
            label="Write a comment..."
            fullWidth
            multiline
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button variant="contained" color="primary" onClick={handleAddComment}>
            Post
          </Button>
        </Stack>

        <Divider sx={{ mb: 2 }} />

        {/* Comment List */}
        <List>
          {comments.map((c) => (
            <React.Fragment key={c.id}>
              <ListItem
                alignItems="flex-start"
                secondaryAction={
                  <IconButton
                    edge="end"
                    aria-label="delete"
                    color="error"
                    onClick={() => handleDeleteComment(c.id)}
                  >
                    <Delete />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      User {c.userId} – {new Date(c.createdAt).toLocaleString()}
                    </Typography>
                  }
                  secondary={
                    <>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ whiteSpace: "pre-line" }}
                      >
                        {c.text}
                      </Typography>
                      {c.attachments && c.attachments.length > 0 && (
                        <Box mt={1}>
                          {c.attachments.map((a, i) => (
                            <Typography
                              key={i}
                              variant="caption"
                              color="primary"
                              sx={{ display: "block", cursor: "pointer" }}
                              onClick={() => window.open(a, "_blank")}
                            >
                              📎 {a}
                            </Typography>
                          ))}
                        </Box>
                      )}
                    </>
                  }
                />
              </ListItem>
              <Divider component="li" />
            </React.Fragment>
          ))}
          {comments.length === 0 && (
            <Typography variant="body2" align="center" color="text.secondary">
              No comments yet. Be the first to comment!
            </Typography>
          )}
        </List>
      </Paper>
    </Box>
  );
};

// ✅ Fix: PropTypes validation
CommentPage.propTypes = {
  taskId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  userId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export default CommentPage;
