"use client";

import { useState } from "react";

export default function Disclosure() {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="disclosure-panel"
        onClick={() => setOpen(!open)}
        className="w-full p-4 text-left font-semibold"
      >
        More information
      </button>

      {open && (
        <div id="disclosure-panel" className="border-t p-4">
          This content can be expanded and collapsed using the button.
        </div>
      )}
    </div>
  );
}