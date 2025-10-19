import React, { useEffect, useState } from "react";
import {
  getSessions,
  getHistory,
  sendChat,
  renameSession,
  deleteSessionApi,
  createNewSession,
} from "../service/chatService";

const Chatbot = () => {
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState("Session_" + new Date().getTime());
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [menuOpen, setMenuOpen] = useState(null);
  const [backendOnline, setBackendOnline] = useState(false);
  const [loading, setLoading] = useState(false);

  // Check Java backend connection
  const checkBackendConnection = async () => {
    try {
      const response = await fetch("http://localhost:8082/api/bot/sessions_list");
      setBackendOnline(response.ok);
      if (response.ok) {
        console.log("✅ Java backend is connected");
      }
    } catch (error) {
      console.error("❌ Java backend connection failed:", error);
      setBackendOnline(false);
      setMessages([
        {
          role: "bot",
          content:
            "❌ Cannot connect to Java backend server. Please ensure your Spring Boot application is running on http://localhost:8082",
        },
      ]);
    }
  };

  // Load Sessions
  const loadSessions = async () => {
    try {
      const data = await getSessions();
      setSessions(data);
    } catch (error) {
      console.error("Failed to load sessions:", error);
    }
  };

  useEffect(() => {
    checkBackendConnection();
    loadSessions();
  }, []);

  // Format Bot Markdown
  const formatBotText = (text) => {
    if (!text) return "";
    return text
      .replace(/(?:\r\n|\r|\n)/g, "<br>")
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
      .replace(/\*(.*?)\*/g, "<i>$1</i>")
      .replace(/### (.*?)(<br>|$)/g, "<h3>$1</h3>")
      .replace(/- (.*?)(<br>|$)/g, "• $1<br>");
  };

  // Send Message to Java Backend
  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const msg = input.trim();
    const userMessage = { role: "user", content: msg };

    setInput("");
    setLoading(true);

    // Add user message and temporary bot message
    setMessages((prev) => [
      ...prev,
      userMessage,
      {
        role: "bot",
        content: "Typing...",
        loading: true,
      },
    ]);

    try {
      const data = await sendChat(msg, currentSession);

      // Java backend returns {reply: "message"} format
      const botReply = data.reply || "No response received from Java backend";

      setMessages((prev) => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;
        if (lastIndex >= 0 && updated[lastIndex].loading) {
          updated[lastIndex] = {
            role: "bot",
            content: botReply,
            loading: false,
          };
        }
        return updated;
      });
    } catch (error) {
      console.error("Send message error:", error);
      setMessages((prev) => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;
        if (lastIndex >= 0 && updated[lastIndex].loading) {
          updated[lastIndex] = {
            role: "bot",
            content: `Error: ${error.message}`,
            loading: false,
          };
        }
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  // Load History from Java Backend
  const loadHistoryHandler = async (sessionName) => {
    try {
      setCurrentSession(sessionName);
      setMessages([]);
      const data = await getHistory(sessionName);

      // Java backend returns List<List<String>> format: [[userMsg, botMsg], [userMsg, botMsg], ...]
      const formatted = data.flatMap(([user, bot]) => [
        { role: "user", content: user },
        { role: "bot", content: bot },
      ]);
      setMessages(formatted);
    } catch (error) {
      console.error("Error loading history:", error);
      setMessages([{ role: "bot", content: `Error loading history: ${error.message}` }]);
    }
  };

  // Rename Session
  const renameSessionHandler = async (oldName) => {
    const newName = prompt("Enter new session name:", oldName);
    if (!newName || newName === oldName) return;

    try {
      await renameSession(oldName, newName);
      await loadSessions();
      if (currentSession === oldName) setCurrentSession(newName);
      setMenuOpen(null);
    } catch (error) {
      console.error("Error renaming session:", error);
      alert("Failed to rename session: " + error.message);
    }
  };

  // Delete Session
  const deleteSessionHandler = async (sessionName) => {
    if (!window.confirm("Are you sure you want to delete this session?")) return;

    try {
      await deleteSessionApi(sessionName);
      if (currentSession === sessionName) {
        setCurrentSession("Session_" + new Date().getTime());
        setMessages([]);
      }
      await loadSessions();
      setMenuOpen(null);
    } catch (error) {
      console.error("Error deleting session:", error);
      alert("Failed to delete session: " + error.message);
    }
  };

  // New Chat
  const newChat = async () => {
    try {
      const res = await createNewSession();
      // Java backend returns {session_name: "new_session_name"}
      const newSessionName = res.session_name;
      setCurrentSession(newSessionName);
      setMessages([]);
      await loadSessions();
    } catch (error) {
      console.error("Error creating new session:", error);
      alert("Failed to create new session: " + error.message);
    }
  };

  // Handle Enter Key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      sendMessage();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "calc(100vh)",
        marginLeft: 270,
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#0d1117",
        color: "#e6edf3",
        overflow: "hidden",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: 280,
          background: "#161b22",
          borderRight: "1px solid #30363d",
          display: "flex",
          flexDirection: "column",
          padding: 20,
          overflowY: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <h3
            style={{
              color: "#00e0ff",
              fontSize: "1rem",
              margin: 0,
              marginRight: 8,
            }}
          >
            📜 Chat History {backendOnline ? "✅" : "❌"}
          </h3>
        </div>

        {!backendOnline && (
          <div
            style={{
              background: "#ff4444",
              color: "white",
              padding: "10px",
              borderRadius: "6px",
              marginBottom: "10px",
              fontSize: "0.8rem",
              textAlign: "center",
            }}
          >
            Java Backend Offline
          </div>
        )}

        <div>
          {sessions.length === 0 && <p>No chat history yet.</p>}
          {sessions.map((s) => (
            <div
              key={s}
              style={{
                background: currentSession === s ? "#2d3748" : "#1e293b",
                border: "1px solid #30363d",
                padding: 10,
                borderRadius: 8,
                marginBottom: 10,
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                position: "relative",
              }}
              onMouseLeave={() => setMenuOpen(null)}
            >
              <span
                style={{
                  flex: 1,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
                onClick={() => loadHistoryHandler(s)}
              >
                {s}
              </span>

              <span
                style={{
                  cursor: "pointer",
                  padding: "2px 6px",
                  fontWeight: "bold",
                  color: "#00e0ff",
                }}
                onClick={() => setMenuOpen(menuOpen === s ? null : s)}
              >
                ⋮
              </span>

              {menuOpen === s && (
                <div
                  style={{
                    position: "absolute",
                    right: 10,
                    top: 35,
                    background: "#161b22",
                    border: "1px solid #30363d",
                    borderRadius: 6,
                    zIndex: 100,
                    minWidth: 80,
                  }}
                >
                  <div
                    onClick={() => renameSessionHandler(s)}
                    style={{
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </div>
                  <div
                    onClick={() => deleteSessionHandler(s)}
                    style={{
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          style={{
            marginTop: 10,
            background: "#00e0ff",
            color: "#000",
            border: "none",
            padding: "12px 18px",
            borderRadius: 8,
            fontWeight: "bold",
            cursor: "pointer",
            opacity: loading ? 0.6 : 1,
          }}
          onClick={newChat}
          disabled={loading}
        >
          ➕ New Chat
        </button>
      </div>

      {/* Chat Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <header
          style={{
            background: "#161b22",
            padding: 15,
            textAlign: "center",
            fontWeight: 600,
            fontSize: "1.2rem",
            color: "#00e0ff",
            borderBottom: "1px solid #30363d",
          }}
        >
          💼 {currentSession} {backendOnline ? "✅" : "❌"}
        </header>

        {/* Chat Box */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                maxWidth: "75%",
                padding: "12px 16px",
                borderRadius: 10,
                lineHeight: 1.6,
                wordWrap: "break-word",
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                background: msg.role === "user" ? "#238636" : "#1e293b",
                color: msg.role === "user" ? "white" : "#e6edf3",
                border: msg.role === "bot" ? "1px solid #30363d" : "none",
              }}
              dangerouslySetInnerHTML={{
                __html: msg.role === "bot" ? formatBotText(msg.content) : msg.content,
              }}
            ></div>
          ))}
        </div>

        {/* Input Area */}
        <div
          style={{
            display: "flex",
            padding: 16,
            background: "#161b22",
            borderTop: "1px solid #30363d",
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your question..."
            disabled={loading || !backendOnline}
            style={{
              flex: 1,
              padding: 12,
              border: "1px solid #30363d",
              borderRadius: 8,
              background: "#0d1117",
              color: "white",
              fontSize: 15,
              outline: "none",
              opacity: loading || !backendOnline ? 0.6 : 1,
            }}
          />
          <button
            style={{
              marginLeft: 10,
              background: "#00e0ff",
              color: "#000",
              border: "none",
              padding: "12px 18px",
              borderRadius: 8,
              fontWeight: "bold",
              cursor: loading || !backendOnline ? "not-allowed" : "pointer",
              opacity: loading || !backendOnline ? 0.6 : 1,
            }}
            onClick={sendMessage}
            disabled={loading || !backendOnline}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
