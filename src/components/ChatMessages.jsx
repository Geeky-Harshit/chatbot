import { useEffect, useRef } from "react";
import { ChatMessage } from "./ChatMessage";
import "./ChatMessages.css";

export function ChatMessages({ chatMessages }) {
  function useAutoScroll(dependency) {
    const chatMessagesRef = useRef(null);
    useEffect(() => {
      const containerElem = chatMessagesRef.current;
      if (containerElem) {
        containerElem.scrollTop = containerElem.scrollHeight;
      }
    }, dependency);
    return chatMessagesRef;
  }

  const chatMessagesRef = useAutoScroll([chatMessages]);
  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.length === 0 ? (
        <p className="welcome-text">
          Welcome to chatbot project! send a message using the toolbox below
        </p>
      ) : (
        chatMessages.map((chat) => (
          <ChatMessage
            key={chat.id}
            message={chat.message}
            sender={chat.sender}
            time={chat.time}
          />
        ))
      )}
    </div>
  );
}
