import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

type ChatWindowProps = {
  onRequestClose: () => void;
  closing?: boolean;
  isVisible?: boolean;
};

export default function ChatWindow({ onRequestClose, closing = false, isVisible = true }: ChatWindowProps) {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! How can I help you today?" }
  ]);

  const [input, setInput] = useState("");
  const sessionIdRef = useRef<string | null>(null);

  // ✅ Load session_id when ChatWindow mounts
  useEffect(() => {
    const saved = localStorage.getItem("chat_session");
    if (saved) {
      sessionIdRef.current = saved;
    }
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // add user message to UI
    setMessages((prev) => [...prev, { sender: "user", text: input }]);

    const userMessage = input;
    setInput("");

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          session_id: sessionIdRef.current, 
          message: userMessage
        })
      });

      const data = await response.json();

      // ✅ Save session ID permanently
      sessionIdRef.current = data.session_id;
      localStorage.setItem("chat_session", data.session_id);

      // add bot message
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.reply }
      ]);

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠ Backend unreachable" }
      ]);
    }
  };

  return (
    <div
      className={`w-96 h-[520px] bg-white rounded-t-3xl shadow-2xl z-50 flex flex-col border border-gray-200 origin-bottom-right
      ${closing ? "animate-pop-out" : isVisible ? "animate-pop-in" : "hidden"}`}
    >

      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center bg-indigo-600 text-white rounded-t-3xl">
        <h2 className="font-semibold">Chatbot</h2>
        <button onClick={onRequestClose} className="text-white">
          <ChevronDown size={24} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-2 ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.sender === "bot" && (
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                🤖
              </div>
            )}

            <div
              className={`px-4 py-2 rounded-2xl max-w-[70%] text-sm whitespace-pre-line ${
                msg.sender === "user"
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-white text-gray-800 border rounded-bl-none"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-4 border-t bg-white flex gap-2">
        <input
          className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50"
          placeholder="Message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl"
        >
          Send
        </button>
      </div>
    </div>
  );
}
