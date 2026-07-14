import { useState } from "react";
import { Chatbot } from "supersimpledev";
import loadingSpinner from "../assets/loading-spinner.gif";
import "./ChatInput.css";
import dayjs from "dayjs"

export function ChatInput({ chatMessages, setChatMessages }) {
  const [chatInput, setChatInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  function saveInputText(event) {
    setChatInput(event.target.value);
  }
  async function sendMessage() {
    if (chatInput !== "") {
      const input = chatInput;
      setChatInput("");
      setIsLoading(true);
      const newChats = [
        ...chatMessages,
        {
          message: input,
          sender: "user",
          id: crypto.randomUUID(),
          time: dayjs().format("h:mma")
        }
      ];
      setChatMessages(newChats);
      const robotMessageId=crypto.randomUUID();
      setChatMessages([
        ...newChats,
        {
          message: <img className="loader" src={loadingSpinner} />,
          sender: "robot",
          id: robotMessageId,
          time: dayjs().format("h:mma")
        },
      ]);
      const resFromChatbot = await Chatbot.getResponseAsync(input);
      setChatMessages([
        ...newChats,
        {
          message: resFromChatbot,
          sender: "robot",
          id: robotMessageId,
          time: dayjs().format("h:mma")
        },
      ]);
      setIsLoading(false);
    }
  }
  function clearChatHistory(){
    setChatMessages([])
    localStorage.clear()
  }
  function handelKeyDown(event) {
    event.key === "Enter" && sendMessage(); // checks for enter
    event.key === "Escape" && setChatInput(""); // checks for esc
  }
  return (
    <div className="chat-input-container">
      <input
        onChange={saveInputText}
        value={chatInput}
        onKeyDown={() => {
          !isLoading && handelKeyDown(event);
        }}
        placeholder="Send message to chatbot"
        size="30"
        className="chat-input"
      />
      <button
        onClick={sendMessage}
        disabled={isLoading}
        className="send-button">
        Send
      </button>
      <button
        onClick={clearChatHistory}
        className="clear-button">
        Clear
      </button>
    </div>
  );
}
