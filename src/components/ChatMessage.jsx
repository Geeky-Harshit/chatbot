import userProfileImage from "../assets/user.png"
import robotProfileImage from "../assets/robot.png"
import "./ChatMessage.css"

export function ChatMessage({ message, sender,time }) {
  return (
    <div className={`chat-message-${sender === "user" ? "user" : "robot"}`}>
      {sender === "robot" && (
        <img src={robotProfileImage} className="chat-message-profile" />
      )}
      <div className="chat-message-text">
        {message}
        <div className="chat-time">{time}</div>
      </div>
      {sender === "user" && (
        <img src={userProfileImage} className="chat-message-profile" />
      )}
    </div>
  );
}