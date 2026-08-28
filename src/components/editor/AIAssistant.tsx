"use client";

import { useState } from "react";

import type { TemplateModel } from "@/types/template";
import type { AICommand } from "@/types/command";
import { parseAICommand } from "@/lib/ai";

interface AIAssistantProps {
  template: TemplateModel;
  onCommand: (command: AICommand) => void;
}

export default function AIAssistant({
  template,
  onCommand,
}: AIAssistantProps) {
  const [prompt, setPrompt] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    const value = prompt.trim();

    if (!value) {
      setMessage("Please enter an instruction.");
      return;
    }

    const command = parseAICommand(value, template);

    if (command.type === "unknown") {
      setMessage(command.message);
      return;
    }

    onCommand(command);

    setMessage("AI edit applied successfully.");
    setPrompt("");
  };

  return (
    <div className="border-b border-[#dedede] bg-white p-4">
      <div className="mb-3">
        <h2 className="text-sm font-semibold">
          AI Assistant
        </h2>

        <p className="mt-1 text-[10px] text-[#999]">
          Describe what you want to change.
        </p>
      </div>

      <textarea
        value={prompt}
        onChange={(event) =>
          setPrompt(event.target.value)
        }
        onKeyDown={(event) => {
          if (
            event.key === "Enter" &&
            (event.ctrlKey || event.metaKey)
          ) {
            event.preventDefault();
            handleSubmit();
          }
        }}
        placeholder='Example: Change hero-title text to "Grow faster"'
        className="min-h-[90px] w-full resize-none rounded-lg border border-[#d9d9d9] p-3 text-xs outline-none transition focus:border-[#ff5630]"
      />

      <button
        type="button"
        onClick={handleSubmit}
        className="mt-2 w-full rounded-lg bg-[#ff5630] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#e94b28]"
      >
        Apply AI Edit
      </button>

      {message && (
        <p className="mt-2 text-[10px] text-[#666]">
          {message}
        </p>
      )}

      <p className="mt-2 text-[9px] text-[#aaa]">
        Tip: Press Ctrl + Enter to apply.
      </p>
    </div>
  );
}