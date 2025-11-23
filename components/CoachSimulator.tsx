"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { LazyMotion, domAnimation, motion } from "framer-motion";

type Message = {
  id: string;
  role: "student" | "ai";
  content: string;
};

const initialMessages: Message[] = [
  {
    id: "welcome",
    role: "ai",
    content:
      "Hey! I’m Orion. Share what you’re studying or struggling with, and I’ll tailor a plan for the next focused hour."
  }
];

const bubbleVariant = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 }
};

const generateId = () => Math.random().toString(36).slice(2, 9);

export default function CoachSimulator() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const lastMessageKey = useMemo(() => messages[messages.length - 1]?.id, [messages]);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [lastMessageKey]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim() || isLoading) return;

    const prompt = input.trim();
    const studentMessage: Message = {
      id: generateId(),
      role: "student",
      content: prompt
    };

    setMessages((prev) => [...prev, studentMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: messages.concat(studentMessage).map((m) => ({
            role: m.role,
            content: m.content
          }))
        })
      });

      if (!response.ok) {
        throw new Error("Unable to reach Orion.");
      }

      const data = await response.json();
      const aiMessage: Message = {
        id: generateId(),
        role: "ai",
        content: data.reply
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: generateId(),
          role: "ai",
          content:
            "I hit a snag reaching the learning engine. Mind trying again in a moment?"
        }
      ]);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="coach" className="section">
      <div className="section-header">
        <h2>Experience the guided learning coach</h2>
        <p>
          Spotlight what you are studying, and Orion drafts a focused plan with deep
          explanations, practice, and recovery strategies. Try a prompt that’s on your
          mind right now.
        </p>
      </div>

      <LazyMotion features={domAnimation}>
        <div className="card" style={{ display: "grid", gap: "1.2rem" }}>
          <div
            ref={containerRef}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.8rem",
              maxHeight: "320px",
              overflowY: "auto",
              paddingRight: "0.4rem"
            }}
            className="chat-container"
            aria-live="polite"
          >
            {messages.map((message) => (
              <motion.div
                key={message.id}
                className={`chat-bubble ${message.role}`}
                variants={bubbleVariant}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.25 }}
              >
                {message.content}
              </motion.div>
            ))}
            {isLoading && (
              <motion.div
                key="loader"
                className="chat-bubble ai"
                variants={bubbleVariant}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.2 }}
              >
                Thinking through the best next steps…
              </motion.div>
            )}
          </div>

          <form className="chat-input" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="E.g. 'Midterm in 10 days for biochem — where do I focus?'"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label="Message Orion"
              required
            />
            <button type="submit" disabled={isLoading}>
              {isLoading ? "Drafting..." : "Send"}
            </button>
          </form>
        </div>
      </LazyMotion>
    </section>
  );
}
