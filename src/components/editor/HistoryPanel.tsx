"use client";

import type { RevisionEntry } from "@/types/history";

interface HistoryPanelProps {
  entries: RevisionEntry[];
}

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function HistoryPanel({
  entries,
}: HistoryPanelProps) {
  const visibleEntries = [...entries].reverse();

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-[#eeeeee] px-4 py-3">
        <h2 className="text-xs font-semibold">
          History
        </h2>

        <p className="mt-1 text-[10px] text-[#999]">
          Recent template changes
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        {visibleEntries.length === 0 ? (
          <div className="py-8 text-center text-xs text-[#aaa]">
            No changes yet.
          </div>
        ) : (
          <div className="space-y-2">
            {visibleEntries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-md border border-[#eeeeee] bg-[#fafafa] p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#333]">
                      {entry.elementId}
                    </p>

                    <p className="mt-1 text-[10px] text-[#888]">
                      {entry.source === "manual"
                        ? "Manual edit"
                        : entry.source === "code"
                        ? "Code edit"
                        : entry.source === "ai"
                        ? "AI edit"
                        : "Restored"}
                    </p>
                  </div>

                  <span className="shrink-0 text-[9px] text-[#aaa]">
                    {formatTime(entry.timestamp)}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between text-[9px] text-[#999]">
                  <span>
                    {entry.viewport}
                  </span>

                  <span>
                    Revision {entry.revision}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}