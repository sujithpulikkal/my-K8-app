import React, { useState, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Fetch all messages from backend
  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/messages"); // relative path, Nginx proxy handles it
      if (!res.ok) throw new Error("Failed to fetch messages");
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Error fetching messages:", err);
    }
  };

  // Submit a new message
  const submitMessage = async () => {
    if (!message.trim()) return; // ignore empty input
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: message }), // proper JSON
      });
      if (!res.ok) {
        console.error("Failed to submit message:", res.statusText);
        return;
      }
      setMessage(""); // clear input
      await fetchMessages(); // refresh list after submit
    } catch (err) {
      console.error("Error submitting message:", err);
    }
  };

  // Load messages on first render
  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>My 3-Tier App</h1>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <button onClick={submitMessage} style={{ padding: "5px 10px" }}>
        Submit
      </button>
      <ul style={{ marginTop: "20px" }}>
        {messages.map((m, i) => (
          <li key={i}>{m.text ?? m}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
