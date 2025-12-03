"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function ChatPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-200px)]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Chat with IE-Companion</h1>
          <p className="text-gray-400">Ask me anything about academics, administration, wellbeing, or time management.</p>
        </div>

        {/* Chatbase Iframe Container */}
        <div className="w-full rounded-xl overflow-hidden border border-gray-800 bg-background-secondary" style={{ minHeight: "700px" }}>
          <iframe
            src="https://www.chatbase.co/chatbot-iframe/lwIeLayH2-BTpUH4kXezY"
            width="100%"
            height="700"
            style={{ minHeight: "700px", border: "none" }}
            frameBorder="0"
            className="w-full"
            title="IE-Companion Chatbot"
            allow="microphone"
          />
        </div>
      </div>
    </div>
  );
}

