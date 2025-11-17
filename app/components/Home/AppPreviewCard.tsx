"use client";

import { useEffect, useState } from "react";

const conversation = [
  { sender: "You", text: "Hello, how are you?" },
  { sender: "Bot", text: "I'm doing great! How can I help you?" },
  { sender: "You", text: "I want to buy a football." },
  { sender: "Bot", text: "Sure! What size or brand are you looking for?" },
  { sender: "You", text: "Size 5, Adidas." },
  {
    sender: "Bot",
    text: "Great choice! Here are some Adidas size 5 footballs.",
  },
];

const AppPreviewCard = () => {
  const [shownMessages, setShownMessages] = useState<number>(1);

  useEffect(() => {
    // Show all messages instantly
    setShownMessages(conversation.length);
  }, []);

  return (
    <div className="relative flex flex-col md:flex-row gap-12 w-full max-w-6xl mb-16 items-start px-2">
      {/* Prompt Writer Box */}
      <div className="bg-white/80 backdrop-blur-sm p-7 rounded-3xl shadow-xl border border-orange-100 z-10 w-full md:w-1/2 transition-shadow hover:shadow-orange-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-5 flex items-center gap-2">
          📝 <span>Prompt Writer</span>
        </h2>
        <textarea
          className="w-full text-black h-50 p-5 border border-gray-200 rounded-xl ring-1 ring-orange-200 focus:ring-2 focus:ring-orange-400 bg-orange-50/30"
          value={`You are a helpful and knowledgeable AI assistant specializing in helping users purchase sports equipment online. Your goal is to provide clear, concise, and friendly guidance throughout the shopping process. `}
          readOnly
        />
      </div>

      {/* Chatbot Conversation Box */}
      <div className="bg-white/90 backdrop-blur-md p-7 rounded-3xl shadow-xl border border-orange-100 z-10 w-full md:w-1/2 transition-shadow hover:shadow-orange-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-5 flex gap-2 items-center">
          🤖 <span>Chatbot Conversation</span>
        </h2>
        <div className="h-52 overflow-y-auto p-2 border border-gray-100 rounded-xl bg-gray-50 flex flex-col gap-3">
          {conversation.map((msg, idx) =>
            shownMessages > idx ? (
              <div
                key={idx}
                className={`flex w-full ${
                  msg.sender === "You" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex flex-col items-${
                    msg.sender === "You" ? "end" : "start"
                  } max-w-[75%]`}
                >
                  <span
                    className={`text-xs font-medium mb-1 ${
                      msg.sender === "You"
                        ? "text-blue-500 text-right"
                        : "text-green-600 text-left"
                    }`}
                  >
                    {msg.sender}
                  </span>
                  <div
                    className={`rounded-2xl px-4 py-2 shadow-sm border text-base break-words ${
                      msg.sender === "You"
                        ? "bg-blue-100 text-blue-900 border-blue-200"
                        : "bg-green-100 text-green-900 border-green-200"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              </div>
            ) : (
              <div key={idx} className="h-7"></div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default AppPreviewCard;
