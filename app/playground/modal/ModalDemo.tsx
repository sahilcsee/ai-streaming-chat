"use client";

import { useState } from "react";
import Modal from "./Modal";

export default function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded border px-4 py-2"
      >
        Open modal
      </button>

      <Modal
        isOpen={open}
        title="Example Modal"
        onClose={() => setOpen(false)}
      >
        <p>This is my hand-built accessible modal.</p>
      </Modal>
    </>
  );
}