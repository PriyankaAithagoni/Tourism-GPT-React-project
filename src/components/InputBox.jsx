import React, { useState } from "react";

const InputBox = ({ handleSend }) => {
  const [input, setInput] = useState("");

  const send = () => {
    handleSend(input);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") send();
  };

  return (
    <div className="input-group mb-3">
      <input
        type="text"
        className="form-control"
        placeholder="Type your destination..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
      />
      <button className="btn btn-primary" onClick={send}>
        Send
      </button>
    </div>
  );
};

export default InputBox;
