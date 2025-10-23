import { useState } from "react";
import axios from "../api/axios";

export default function ChatWidget({ deviceId }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;
    const res = await axios.post("/ai/chat/", {
      message: input,
      device: deviceId,
    });
    setMessages([...messages, { from: "user", text: input }]);
    setMessages((prev) => [
      ...prev,
      { from: "ai", text: res.data.steps.join("\n") },
    ]);
    setInput("");
  };

  return (
    <div className="border rounded p-2 bg-gray-50">
      <div className="h-40 overflow-y-auto mb-2">
        {messages.map((m, idx) => (
          <div key={idx} className={m.from === "user" ? "text-blue-600" : "text-green-600"}>
            <strong>{m.from}:</strong> {m.text}
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          className="flex-1 border p-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-3" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}
