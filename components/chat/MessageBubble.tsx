import React from "react";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: string;
  sender: "user" | "ai";
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, sender }) => {
  const isUser = sender === "user";

  return (
    <div
      className={cn(
        "flex",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3",
          isUser
            ? "bg-primary text-white rounded-br-sm"
            : "bg-background-secondary text-gray-100 border border-gray-700 rounded-bl-sm"
        )}
      >
        <p className="text-sm sm:text-base whitespace-pre-wrap break-words">
          {message}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;

