const BASE_URL = "http://localhost:8082/api/bot";

export const getSessions = async () => {
  try {
    const res = await fetch(`${BASE_URL}/sessions_list`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("Error fetching sessions:", err);
    return [];
  }
};

export const getHistory = async (sessionName) => {
  try {
    const res = await fetch(`${BASE_URL}/history/${encodeURIComponent(sessionName)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to fetch history`);
    return await res.json();
  } catch (err) {
    console.error("Error fetching history:", err);
    throw err;
  }
};

export const sendChat = async (message, session) => {
  try {
    console.log("Sending chat request to Java backend...");

    const res = await fetch(`${BASE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message,
        session: session,
      }),
    });

    console.log("Response status:", res.status);

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Java backend error:", errorText);
      throw new Error(`HTTP ${res.status}: ${errorText}`);
    }

    const data = await res.json();
    console.log("Java backend response:", data);
    return data;
  } catch (err) {
    console.error("sendChat network error:", err);
    throw new Error(
      `Cannot connect to Java backend. Make sure Spring Boot is running on port 8080. Error: ${err.message}`
    );
  }
};

export const renameSession = async (oldName, newName) => {
  try {
    const res = await fetch(`${BASE_URL}/rename_session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        oldName: oldName,
        newName: newName,
      }),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to rename session`);
    return await res.json();
  } catch (err) {
    console.error("Error renaming session:", err);
    throw err;
  }
};

export const deleteSessionApi = async (sessionName) => {
  try {
    const res = await fetch(`${BASE_URL}/delete_session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionName: sessionName,
      }),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to delete session`);
    return await res.json();
  } catch (err) {
    console.error("Error deleting session:", err);
    throw err;
  }
};

export const createNewSession = async () => {
  try {
    const res = await fetch(`${BASE_URL}/new_session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to create new session`);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error creating session:", err);
    throw err;
  }
};
