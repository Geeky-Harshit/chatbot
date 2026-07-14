import { useEffect, useState } from "react";
import "./App.css";
import { ChatInput } from "./components/ChatInput";
import { ChatMessages } from "./components/ChatMessages";
import { Chatbot } from "supersimpledev";

function App() {
  const [chatMessages, setChatMessages] = useState(()=>JSON.parse(localStorage.getItem("message"))||[]);

  useEffect(()=>{
    localStorage.setItem("message",JSON.stringify(chatMessages))
  },[chatMessages])

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
