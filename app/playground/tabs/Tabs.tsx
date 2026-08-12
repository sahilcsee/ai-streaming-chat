"use client";

import { useState } from "react";

const tabs = [
  {
    id: "one",
    label: "Tab One",
    content: "This is the content of Tab One.",
  },
  {
    id: "two",
    label: "Tab Two",
    content: "This is the content of Tab Two.",
  },
  {
    id: "three",
    label: "Tab Three",
    content: "This is the content of Tab Three.",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("one");

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);

    if (event.key === "ArrowRight") {
      const next = tabs[(currentIndex + 1) % tabs.length];
      setActiveTab(next.id);
    }

    if (event.key === "ArrowLeft") {
      const previous =
        tabs[(currentIndex - 1 + tabs.length) % tabs.length];

      setActiveTab(previous.id);
    }

    if (event.key === "Home") {
      setActiveTab(tabs[0].id);
    }

    if (event.key === "End") {
      setActiveTab(tabs[tabs.length - 1].id);
    }
  }

  const active = tabs.find((tab) => tab.id === activeTab);

  return (
    <div>
      <div role="tablist" aria-label="Example tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={handleKeyDown}
            className="mr-2 rounded border px-4 py-2"
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="mt-4 rounded border p-4"
      >
        {active?.content}
      </div>
    </div>
  );
}