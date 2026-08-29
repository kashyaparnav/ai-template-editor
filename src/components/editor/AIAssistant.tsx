"use client";

import { useState } from "react";

import type { TemplateModel } from "@/types/template";
import type { AICommand } from "@/types/command";
import type { AIProposal } from "@/types/edit";

import { generateAIProposal } from "@/lib/ai";

interface AIAssistantProps {
  template: TemplateModel;
  selectedId: string | null;
  viewport: "desktop" | "tablet" | "mobile";
  onCommand: (command: AICommand) => void;
}

export default function AIAssistant({
  template,
  selectedId,
  viewport,
  onCommand,
}: AIAssistantProps) {
  const [prompt, setPrompt] = useState("");
  const [proposals, setProposals] = useState<AIProposal[]>([]);
  const [message, setMessage] = useState("");

  const handleGenerate = () => {
    const value = prompt.trim();

    if (!value) {
      setMessage("Please enter an instruction.");
      return;
    }

    if (!selectedId) {
      setMessage("Please select an element first.");
      return;
    }

    const generated = generateAIProposal({
      template,
      selectedIds: selectedId ? [selectedId] : [],
      instruction: value,
      viewport,
    });

    if (generated.length === 0) {
      setMessage("No applicable AI edit was found.");
      setProposals([]);
      return;
    }

    if (generated[0].type === "unknown") {
      setMessage(generated[0].reason);
      setProposals([]);
      return;
    }

    setProposals(generated);
    setMessage("AI proposal generated.");
  };

  const handleApply = (proposal: AIProposal) => {
    if (proposal.type === "unknown") {
      return;
    }

    if (proposal.type === "update_props") {
      onCommand({
        type: "update_props",
        elementId: proposal.elementId,
        props: proposal.after.props ?? {},
      });
    }

    if (proposal.type === "update_style") {
      onCommand({
        type: "update_style",
        elementId: proposal.elementId,
        style: proposal.after.style ?? {},
      });
    }

    if (proposal.type === "move_element") {
      onCommand({
        type: "move_element",
        elementId: proposal.elementId,
        x: proposal.after.x,
        y: proposal.after.y,
      });
    }

    if (proposal.type === "resize_element") {
      onCommand({
        type: "resize_element",
        elementId: proposal.elementId,
        width: proposal.after.width,
        height: proposal.after.height,
      });
    }

    setMessage("AI edit applied successfully.");
    setProposals([]);
    setPrompt("");
  };

  const handleReject = () => {
    setProposals([]);
    setMessage("Proposal rejected.");
  };

  return (
    <div className="border-b border-[#dedede] bg-white p-4">
      <div className="mb-3">
        <h2 className="text-sm font-semibold">AI Assistant</h2>

        <p className="mt-1 text-[10px] text-[#999]">
          Describe what you want to change.
        </p>
      </div>

      <textarea
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        onKeyDown={(event) => {
          if (
            event.key === "Enter" &&
            (event.ctrlKey || event.metaKey)
          ) {
            event.preventDefault();
            handleGenerate();
          }
        }}
        placeholder='Example: rewrite the selected heading'
        className="min-h-[90px] w-full resize-none rounded-lg border border-[#d9d9d9] p-3 text-xs outline-none transition focus:border-[#ff5630]"
      />

      <button
        type="button"
        onClick={handleGenerate}
        className="mt-2 w-full rounded-lg bg-[#ff5630] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#e94b28]"
      >
        Generate Proposal
      </button>

      {message && (
        <p className="mt-2 text-[10px] text-[#666]">
          {message}
        </p>
      )}

      {proposals.length > 0 && (
        <div className="mt-4 rounded-lg border border-[#dedede] bg-[#fafafa] p-3">
          <div className="mb-3">
            <p className="text-xs font-semibold">
              AI Proposal
            </p>

            <p className="mt-1 text-[10px] text-[#777]">
              {proposals[0].reason}
            </p>
          </div>

          {proposals.map((proposal) => (
            <div
              key={proposal.id}
              className="rounded-md border border-[#e5e5e5] bg-white p-3"
            >
              <p className="text-[10px] font-medium text-[#555]">
                {proposal.type.replace("_", " ")}
              </p>

              {proposal.after.props?.text !== undefined && (
                <div className="mt-2">
                  <p className="text-[9px] text-[#999]">
                    New text
                  </p>

                  <p className="mt-1 rounded border border-[#eee] bg-[#fafafa] p-2 text-xs">
                    {String(proposal.after.props.text)}
                  </p>
                </div>
              )}

              {proposal.after.style && (
                <div className="mt-2">
                  <p className="text-[9px] text-[#999]">
                    Style changes
                  </p>

                  <div className="mt-1 text-[10px] text-[#555]">
                    {Object.entries(proposal.after.style).map(
                      ([key, value]) => (
                        <div key={key}>
                          {key}: {String(value)}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {(proposal.after.x !== undefined ||
                proposal.after.y !== undefined) && (
                <div className="mt-2 text-[10px] text-[#555]">
                  Position:{" "}
                  {proposal.after.x !== undefined
                    ? `X ${proposal.after.x}`
                    : ""}
                  {" "}
                  {proposal.after.y !== undefined
                    ? `Y ${proposal.after.y}`
                    : ""}
                </div>
              )}

              {(proposal.after.width !== undefined ||
                proposal.after.height !== undefined) && (
                <div className="mt-2 text-[10px] text-[#555]">
                  Size:{" "}
                  {proposal.after.width !== undefined
                    ? `W ${proposal.after.width}`
                    : ""}
                  {" "}
                  {proposal.after.height !== undefined
                    ? `H ${proposal.after.height}`
                    : ""}
                </div>
              )}

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleApply(proposal)}
                  className="flex-1 rounded-md bg-[#111] px-3 py-2 text-[10px] font-medium text-white hover:bg-[#222]"
                >
                  Apply
                </button>

                <button
                  type="button"
                  onClick={handleReject}
                  className="flex-1 rounded-md border border-[#ddd] bg-white px-3 py-2 text-[10px] font-medium text-[#555] hover:bg-[#f5f5f5]"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-2 text-[9px] text-[#aaa]">
        Tip: Press Ctrl + Enter to generate a proposal.
      </p>
    </div>
  );
}