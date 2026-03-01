import React, { useState } from "react";
import "./style.css";

function App() {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const sendMessage = async () => {
      if(message.trim() === "") return;
    try {
      const response = await fetch(`${apiUrl}/chat`, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({message})
      });
        const data = await response.json();
      setChatHistory(data.history.filter(entry => entry.role !== "system"));
      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };
const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  const clearChat = () => {
      fetch(`${apiUrl}/clear`, {
          method:"POST"
      })
      .then(() => setChatHistory([]))
      .catch(error => console.error("Error clearing chat:", error));
  }

  return (
    <div className="chat-container">
        <h1 className="chat-title">AI chatbot</h1>
        <div className="chat-window">
            {chatHistory.map((entry, index)=>(
                <div key={index} className={`chat-bubble ${entry.role === "user" ? "user" : "bot"}`}>
                    {entry.content}
                    </div>
            ))}
            </div>
            <div className="chat-input-area">
            <input type ="text"
                className="chat-input"
                value={message}
                onChange={(e)=> setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here.."/>
            <button className="chat-button" onClick={sendMessage}>Send</button>
            <button className="chat-button clear" onClick={clearChat}>Clear</button>
            </div>
        </div>
  );
}

export default App;