"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";

export default function Chat() {
  const [input, setInput] = useState("");

  const {
    messages,
    sendMessage,
    status,
    stop,
  } = useChat();

  const isStreaming =
    status === "submitted" ||
    status === "streaming";

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!input.trim() || isStreaming) return;

    const message = input;
    setInput("");

    await sendMessage({
      text: message,
    });
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col p-4">

      <header className="mb-6">
        <h1 className="text-3xl font-bold">
          AI Qualification Chat
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Tell us what you are looking for.
        </p>
      </header>

      <section className="flex-1 space-y-4 overflow-y-auto rounded-xl border p-4">

        {messages.length === 0 && (
          <div className="py-10 text-center text-gray-500">
            Start a conversation with AI 👋
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.role === "user"
                ? "ml-auto max-w-[80%] rounded-2xl bg-black p-4 text-white"
                : "mr-auto max-w-[80%] rounded-2xl bg-gray-100 p-4 text-black"
            }
          >
            {message.parts.map((part, index) => {
              if (part.type === "text") {
                return (
                  <span key={index}>
                    {part.text}
                  </span>
                );
              }

              return null;
            })}
          </div>
        ))}

        {status === "submitted" && (
          <div className="mr-auto rounded-2xl bg-gray-100 p-4 text-sm text-gray-500">
            Thinking...
          </div>
        )}

      </section>

      <form
        onSubmit={handleSubmit}
        className="mt-4 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="min-w-0 flex-1 rounded-xl border p-3 outline-none focus:ring-2"
        />

        {isStreaming ? (
          <button
            type="button"
            onClick={stop}
            className="rounded-xl border px-5 py-3"
          >
            Stop
          </button>
        ) : (
          <button
            type="submit"
            className="rounded-xl bg-black px-5 py-3 text-white"
          >
            Send
          </button>
        )}
      </form>

    </main>
  );
}