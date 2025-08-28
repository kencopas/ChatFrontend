"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ChatPage() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([
    { role: "assistant", content: "Hi!\nI’m your learning coach. Ask me anything." },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);


  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");

    // scroll only when user sends
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });

    try {
      const res = await fetch("http://localhost:8000/api/v1/llm/invoke", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userQuery: input }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.markdown },
      ]);

      // ⚠️ don’t scroll here – let the assistant’s reply just appear
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <div className="h-screen w-full flex flex-col items-center bg-gray-50 dark:bg-gray-950">
      {/* Chat Container */}
      <main className="flex flex-col flex-grow w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col flex-grow overflow-y-auto gap-6 pb-6">
          {messages.map((msg, idx) => (
            <div key={idx} className="w-full">
              {msg.role === "assistant" ? (
                <div className="message-assistant markdown">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="message-user">{msg.content}</div>
              )}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
      </main>

      {/* Input Bar */}
      <div className="w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-4 bg-background border-t border-gray-200 dark:border-gray-800">
        <div className="flex gap-2 items-center bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl px-3 py-2 shadow-sm">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Send a message..."
            className="flex-grow bg-transparent text-sm focus:outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          <button
            onClick={sendMessage}
            className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}
