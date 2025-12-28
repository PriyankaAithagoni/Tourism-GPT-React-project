import React from "react";

const Message = ({ sender, text }) => {
  return (
    <div className={`message ${sender}`}>
      {text.split("\n").map((line, idx) => (
        <div key={idx}>{line}</div>
      ))}
    </div>
  );
};

export default Message;
