import ChatInterface from "@/components/app/ChatInterface";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Assistant - Real-time Chat Interface",
  description: "Interactive AI chat interface with real-time workflow visualization. Start conversations and watch AI tools execute in beautiful animated flows.",
};

export default function Home() {
  return (
    <ChatInterface />
  );
}