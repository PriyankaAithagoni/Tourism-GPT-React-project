import React, { useEffect, useRef } from "react";
import Message from "./Message";

const ChatBox = ({ messages }) => {
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="card chat-card mb-3">
      <div className="card-body d-flex flex-column" id="chat-box">
        {messages.map((msg, index) => (
          <Message key={index} sender={msg.sender} text={msg.text} />
        ))}
        <div ref={chatEndRef} />
      </div>
    </div>
  );
};

export default ChatBox;
