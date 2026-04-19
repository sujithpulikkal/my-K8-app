import React, { useState, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    const res = await fetch("/api/messages");
    const data = await res.json();
    setMessages(data);
  };

  const submitMessage = async () => {
    await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: message }),
    });
    setMessage("");
    fetchMessages();
  };

  useEffect(() => { fetchMessages(); }, []);

  return (
    <div>
      <h1>My 3-Tier App</h1>
      <input value={message} onChange={e => setMessage(e.target.value)} />
      <button onClick={submitMessage}>Submit</button>
      <ul>
        {messages.map((m, i) => <li key={i}>{m.text}</li>)}
      </ul>
    </div>
  );
}

export default App;
