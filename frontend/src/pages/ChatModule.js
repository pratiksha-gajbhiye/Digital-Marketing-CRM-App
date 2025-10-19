import React, { useEffect, useState, useRef } from "react";
import PropTypes from "prop-types";
import communicationService from "../service/communicationService";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

const WhatsAppLikeChat = ({ currentUser }) => {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedClientId, setSelectedClientId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [stompConnected, setStompConnected] = useState(false);
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [currentUserData, setCurrentUserData] = useState(null);

  const stompClient = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!currentUser) return;

    const socket = new SockJS("http://localhost:8082/ws");
    const client = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      debug: (str) => console.log("[STOMP]", str),
      onConnect: () => {
        setStompConnected(true);

        client.subscribe("/topic/messages", (msg) => {
          const receivedMsg = JSON.parse(msg.body);
          if (receivedMsg.receiver === currentUser) receivedMsg.status = "READ";
          setMessages((prev) => [...prev, receivedMsg]);
        });

        client.subscribe("/topic/online-users", (msg) => {
          setOnlineUsers(JSON.parse(msg.body));
        });
      },
      onStompError: console.error,
      onWebSocketError: console.error,
      onDisconnect: () => setStompConnected(false),
    });

    stompClient.current = client;
    client.activate();
    return () => client.deactivate();
  }, [currentUser]);

  useEffect(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  useEffect(() => {
    if (currentUser && selectedClientId) {
      communicationService
        .getChatHistory(currentUser, selectedClientId)
        .then((history) => {
          setMessages(
            history.map((m) => ({
              ...m,
              status: m.status || (m.sender === currentUser ? "SENT" : "READ"),
            }))
          );
        })
        .catch(console.error);
    }
  }, [currentUser, selectedClientId]);

  useEffect(() => {
    communicationService.getAllClients().then(setClients).catch(console.error);
  }, []);

  const handleSend = () => {
    if (!stompConnected) return alert("Connecting…");
    if (!newMessage.trim() || !selectedClientId) return;

    const msgDto = {
      sender: currentUser,
      receiver: selectedClientId,
      content: newMessage,
      type: "MESSAGE",
      timestamp: new Date().toISOString(),
      status: "SENT",
    };

    stompClient.current.publish({ destination: "/app/sendMessage", body: JSON.stringify(msgDto) });
    setMessages((prev) => [...prev, msgDto]);
    setNewMessage("");
  };

  const handleUpload = async () => {
    if (!selectedFile || !selectedClientId) return;
    try {
      const uploadedMsg = await communicationService.uploadFile(
        selectedFile,
        currentUser,
        selectedClientId
      );
      setMessages((prev) => [...prev, { ...uploadedMsg, status: "SENT" }]);
      setSelectedFile(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfilePicUpload = async () => {
    if (!profilePicFile) return;
    try {
      const updatedUser = await communicationService.uploadProfilePic(currentUser, profilePicFile);
      setCurrentUserData(updatedUser);
      alert("Profile picture updated!");
      setProfilePicFile(null);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredClients = clients.filter((c) =>
    c.clientName?.toLowerCase().includes(search.toLowerCase())
  );
  const selectedClientObj = clients.find((c) => c.id === selectedClientId);

  const renderTicks = (status) => {
    if (status === "SENT") return <span className="ticks">✓</span>;
    if (status === "DELIVERED") return <span className="ticks">✓✓</span>;
    if (status === "READ") return <span className="ticks read">✓✓</span>;
    return null;
  };

  return (
    <div className="container">
      <style>{`
        .container { display:flex; justify-content:center; align-items:center; height:100vh; background:#f0f2f5; font-family:sans-serif; }
        .chat-card { width:80%; max-width:900px; height:80%; display:flex; box-shadow:0 4px 20px rgba(0,0,0,0.1); border-radius:10px; overflow:hidden; background:#fff; font-size:0.85rem; }
        .sidebar { width:30%; border-right:1px solid #ddd; display:flex; flex-direction:column; }
        .search-box { padding:0.4rem; background:#ededed; }
        .search-input { width:100%; padding:0.4rem; border-radius:20px; border:none; outline:none; font-size:0.85rem; }
        .client-list { flex:1; overflow-y:auto; background:#fff; }
        .client-item { display:flex; align-items:center; padding:0.7rem; cursor:pointer; border-bottom:1px solid #eee; font-size:0.85rem; }
        .client-item.selected { background:#f0f0f0; }
        .avatar { width:35px; height:35px; border-radius:50%; margin-right:10px; }
        .online-dot { color:green; margin-left:5px; font-size:0.7rem; cursor:help; }
        .chat-panel { flex:1; display:flex; flex-direction:column; }
        .chat-header { padding:0.8rem; background:#ededed; border-bottom:1px solid #ddd; display:flex; align-items:center; }
        .chat-messages { flex:1; overflow-y:auto; padding:0.8rem; background:#efeae2; font-size:0.85rem; }
        .message { margin-bottom:0.4rem; display:flex; }
        .message.sent { justify-content:flex-end; }
        .message-content { background:#fff; padding:0.4rem 0.8rem 1.2rem 0.8rem; border-radius:7px; max-width:60%; font-size:0.85rem; position:relative; box-shadow:0 1px 1px rgba(0,0,0,0.1); }
        .message-content.sent { background:#dcf8c6; }
        .timestamp { position:absolute; bottom:2px; right:24px; font-size:0.65rem; color:#999; }
        .ticks { position:absolute; bottom:2px; right:6px; font-size:0.7rem; }
        .ticks.read { color:#34B7F1; }
        .input-area { display:flex; padding:0.4rem; background:#f0f0f0; border-top:1px solid #ddd; }
        .text-input { flex:1; padding:0.4rem; border-radius:20px; border:none; outline:none; margin-right:0.4rem; font-size:0.85rem; }
        .file-input { margin-right:0.4rem; font-size:0.85rem; }
        .button { margin-right:0.4rem; padding:0.3rem 0.7rem; border:none; border-radius:5px; background:#128c7e; color:#fff; cursor:pointer; font-size:0.85rem; }
        .button:disabled { background:#999; cursor:not-allowed; }
      `}</style>

      <div className="chat-card">
        <div className="sidebar">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search or start new chat"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="client-list">
            {filteredClients.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedClientId(c.id)}
                className={`client-item ${selectedClientId === c.id ? "selected" : ""}`}
              >
                <img
                  src={c.clientImage || "https://via.placeholder.com/35"}
                  alt="avatar"
                  className="avatar"
                />
                <div>
                  <strong>{c.clientName}</strong>
                  {onlineUsers.includes(c.id) && (
                    <span className="online-dot" title="Online">
                      {" "}
                      ● online
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: "0.5rem", borderTop: "1px solid #ddd" }}>
            <p style={{ margin: "0 0 0.3rem 0", fontSize: "0.8rem" }}>Update Profile Picture</p>
            <input
              type="file"
              onChange={(e) => setProfilePicFile(e.target.files[0])}
              className="file-input"
            />
            {profilePicFile && (
              <div style={{ marginTop: "0.5rem" }}>
                <img src={URL.createObjectURL(profilePicFile)} alt="preview" className="avatar" />
              </div>
            )}
            <button onClick={handleProfilePicUpload} className="button" disabled={!stompConnected}>
              Upload
            </button>
            {currentUserData?.profilePic && (
              <div style={{ marginTop: "0.5rem" }}>
                <img src={currentUserData.profilePic} alt="me" className="avatar" />
              </div>
            )}
          </div>
        </div>

        <div className="chat-panel">
          <div className="chat-header">
            {selectedClientObj ? (
              <>
                <img
                  src={selectedClientObj.clientImage || "https://via.placeholder.com/40"}
                  alt="avatar"
                  className="avatar"
                />
                <h4 style={{ margin: 0, fontSize: "0.9rem" }}>{selectedClientObj.clientName}</h4>
              </>
            ) : (
              <h4 style={{ margin: 0, fontSize: "0.9rem" }}>Select a client to chat</h4>
            )}
          </div>

          <div className="chat-messages">
            {messages
              .filter(
                (m) =>
                  (m.sender === currentUser && m.receiver === selectedClientId) ||
                  (m.sender === selectedClientId && m.receiver === currentUser)
              )
              .map((m, i) => (
                <div key={i} className={`message ${m.sender === currentUser ? "sent" : ""}`}>
                  <div className={`message-content ${m.sender === currentUser ? "sent" : ""}`}>
                    {m.content ? (
                      m.content
                    ) : (
                      <a href={`data:${m.fileType};base64,${m.fileData}`} download={m.fileName}>
                        📎 {m.fileName}
                      </a>
                    )}
                    <span className="timestamp">
                      {m.timestamp
                        ? new Date(m.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : ""}
                    </span>
                    {m.sender === currentUser && renderTicks(m.status)}
                  </div>
                </div>
              ))}
            <div ref={chatEndRef}></div>
          </div>

          {selectedClientId && (
            <div className="input-area">
              <input
                type="file"
                onChange={(e) => setSelectedFile(e.target.files[0])}
                className="file-input"
              />
              <input
                type="text"
                placeholder="Type a message"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="text-input"
              />
              <button onClick={handleSend} className="button" disabled={!stompConnected}>
                Send
              </button>
              <button onClick={handleUpload} className="button" disabled={!stompConnected}>
                Upload
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

WhatsAppLikeChat.propTypes = { currentUser: PropTypes.string.isRequired };
export default WhatsAppLikeChat;
