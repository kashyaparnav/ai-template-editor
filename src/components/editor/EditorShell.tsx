"use client";

import { useMemo, useState } from "react";

import Canvas from "@/components/canvas/Canvas";
import HistoryPanel from "@/components/editor/HistoryPanel";
import PropertiesPanel from "@/components/editor/PropertiesPanel";
import AIAssistant from "@/components/editor/AIAssistant";
import type { AICommand } from "@/types/command";

import {
  generateAIProposal,
  type AIProposal,
} from "@/lib/ai";
import {
  createHistoryState,
  pushHistory,
  undoHistory,
  redoHistory,
} from "@/lib/history";

import type { HistoryState } from "@/lib/history";

import type {
  ElementStyle,
  TemplateElement,
  Viewport,
} from "@/types/element";

import type { TemplateModel } from "@/types/template";

interface EditorShellProps {
  initialTemplate: TemplateModel;
}

const viewportLabels: Record<Viewport, string> = {
  desktop: "Desktop",
  tablet: "Tablet",
  mobile: "Mobile",
};

type CanvasChanges = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
};

export default function EditorShell({
  initialTemplate,
}: EditorShellProps) {
  // ==========================================================
  // TEMPLATE
  // ==========================================================

  const [template, setTemplate] =
    useState<TemplateModel>(initialTemplate);

  // ==========================================================
  // VIEWPORT
  // ==========================================================

  const [viewport, setViewport] =
    useState<Viewport>("desktop");

  // ==========================================================
  // SELECTION
  // ==========================================================

  const [selectedIds, setSelectedIds] =
  useState<string[]>([]);

  const handleSelect = (
  elementId: string,
  additive = false
) => {
  setSelectedIds((current) => {
    // Normal click = only this element
    if (!additive) {
      return [elementId];
    }

    // Ctrl / Cmd / Shift click on selected element = remove it
    if (current.includes(elementId)) {
      return current.filter(
        (id) => id !== elementId
      );
    }

    // Add element to current selection
    return [...current, elementId];
  });
};

  // ==========================================================
  // HISTORY
  // ==========================================================

  const [history, setHistory] =
    useState<HistoryState>(() =>
      createHistoryState()
    );

  const [aiInstruction, setAIInstruction] =
    useState("");

  const [aiProposals, setAIProposals] =
    useState<AIProposal[]>([]);

  const [aiError, setAIError] =
    useState<string>("");
  // ==========================================================
  // DRAG / RESIZE SNAPSHOT
  // ==========================================================

  const [
    interactionStartTemplate,
    setInteractionStartTemplate,
  ] = useState<TemplateModel | null>(null);

  // ==========================================================
  // SELECTED ELEMENT
  // ==========================================================

  const selectedElement = useMemo<TemplateElement | null>(() => {
  const firstSelectedId = selectedIds[0];

  if (!firstSelectedId) {
    return null;
  }

  return (
    template.elements.find(
      (element) => element.id === firstSelectedId
    ) ?? null
  );
}, [template.elements, selectedIds]);

  // ==========================================================
  // SAVE HISTORY
  // ==========================================================

  const saveHistory = (
    previousTemplate: TemplateModel
  ) => {
    setHistory((currentHistory) =>
      pushHistory(
        currentHistory,
        previousTemplate
      )
    );
  };
  
  const handleApplyAIProposal = (
  proposal: AIProposal
) => {
  const element = template.elements.find(
    (item) => item.id === proposal.elementId
  );

  if (!element) {
    setAIError("Target element no longer exists.");
    return;
  }

  if (element.revision !== proposal.baseRevision) {
    setAIError(
      "This proposal is stale. Generate a new proposal."
    );
    return;
  }

  const previousTemplate = template;

  setTemplate((current) => {
    const updatedElements =
      current.elements.map((item) => {
        if (item.id !== proposal.elementId) {
          return item;
        }

        /* =========================
           PROPS
        ========================= */

        let updatedItem = item;

        if (proposal.after.props) {
          updatedItem = {
            ...updatedItem,
            props: {
              ...updatedItem.props,
              ...proposal.after.props,
            },
          };
        }

        /* =========================
           STYLE / POSITION
        ========================= */

        const styleChanges = {
          ...(proposal.after.style ?? {}),
          ...(proposal.after.x !== undefined
            ? { x: proposal.after.x }
            : {}),
          ...(proposal.after.y !== undefined
            ? { y: proposal.after.y }
            : {}),
          ...(proposal.after.width !== undefined
            ? { width: proposal.after.width }
            : {}),
          ...(proposal.after.height !== undefined
            ? { height: proposal.after.height }
            : {}),
        };

        if (Object.keys(styleChanges).length > 0) {
          if (proposal.viewport === "desktop") {
            updatedItem = {
              ...updatedItem,
              base: {
                ...updatedItem.base,
                ...styleChanges,
              },
            };
          } else {
            updatedItem = {
              ...updatedItem,
              overrides: {
                ...updatedItem.overrides,
                [proposal.viewport]: {
                  ...(updatedItem.overrides?.[
                    proposal.viewport
                  ] ?? {}),
                  ...styleChanges,
                },
              },
            };
          }
        }

        return {
          ...updatedItem,
          revision: updatedItem.revision + 1,
        };
      });

    return {
      ...current,
      version: current.version + 1,
      elements: updatedElements,
    };
  });

  saveHistory(previousTemplate);

  setAIProposals((current) =>
    current.filter(
      (item) => item.id !== proposal.id
    )
  );

  setAIError("");
};

  // ==========================================================
  // AI PROPOSAL GENERATION
  // ==========================================================

  const handleGenerateAI = () => {
    setAIError("");
    setAIProposals([]);

    if (selectedIds.length === 0) {
  return;
}

    if (!aiInstruction.trim()) {
      setAIError("Enter an instruction.");
      return;
    }

    if (!aiInstruction.trim()) {
  setAIError("Enter an instruction.");
  return;
}

if (selectedIds.length === 0) {
  setAIError("Select at least one element.");
  return;
}

const proposals = generateAIProposal({
  template,
  selectedIds,
  instruction: aiInstruction,
  viewport,
});

    if (proposals.length === 0) {
      setAIError("No valid proposal could be generated.");
      return;
    }

    setAIProposals(proposals);
  };

  // ==========================================================
  // PROPERTY PANEL CHANGE
  // ==========================================================

  const handleElementChange = (changes: {
    props?: Record<string, unknown>;
    style?: Partial<ElementStyle>;
  }) => {
    const selectedId = selectedIds[0];

if (!selectedId) {
  return;
} 
    if (!selectedId) {
      return;
    }
    const previousTemplate = template;

    setTemplate((current) => {
      const updatedElements =
        current.elements.map((element) => {
          if (element.id !== selectedId) {
            return element;
          }

          const updatedProps = {
            ...element.props,
            ...(changes.props ?? {}),
          };

          // Desktop -> base
          if (viewport === "desktop") {
            return {
              ...element,
              props: updatedProps,
              base: {
                ...element.base,
                ...(changes.style ?? {}),
              },
              revision: element.revision + 1,
            };
          }

          // Tablet / Mobile -> overrides
          return {
            ...element,
            props: updatedProps,
            overrides: {
              ...element.overrides,
              [viewport]: {
                ...(element.overrides?.[viewport] ?? {}),
                ...(changes.style ?? {}),
              },
            },
            revision: element.revision + 1,
          };
        });

      return {
        ...current,
        version: current.version + 1,
        elements: updatedElements,
      };
    });

    saveHistory(previousTemplate);
  };

  // ==========================================================
  // CANVAS INTERACTION START
  // ==========================================================

  const handleInteractionStart = (
    elementId: string
  ) => {
    setInteractionStartTemplate(template);
  };

  // ==========================================================
  // CANVAS INTERACTION END
  // ==========================================================

  const handleInteractionEnd = (
    elementId: string
  ) => {
    if (!interactionStartTemplate) {
      return;
    }

    // Nothing changed
    if (
      interactionStartTemplate.version ===
      template.version
    ) {
      setInteractionStartTemplate(null);
      return;
    }

    // Save ONE history entry for the whole
    // drag / resize interaction.
    saveHistory(
      interactionStartTemplate
    );

    setInteractionStartTemplate(null);
  };

  // ==========================================================
  // CANVAS DRAG / RESIZE CHANGE
  // ==========================================================

  const handleCanvasElementChange = (
    elementId: string,
    changes: CanvasChanges
  ) => {
    setTemplate((current) => {
      const updatedElements =
        current.elements.map((element) => {
          if (element.id !== elementId) {
            return element;
          }

          // Desktop -> base
          if (viewport === "desktop") {
            return {
              ...element,
              base: {
                ...element.base,
                ...changes,
              },
              revision: element.revision + 1,
            };
          }

          // Tablet / Mobile -> overrides
          return {
            ...element,
            overrides: {
              ...element.overrides,
              [viewport]: {
                ...(element.overrides?.[viewport] ?? {}),
                ...changes,
              },
            },
            revision: element.revision + 1,
          };
        });

      return {
        ...current,
        version: current.version + 1,
        elements: updatedElements,
      };
    });
  };




  // ==========================================================
  // UNDO
  // ==========================================================

  const handleUndo = () => {
    setHistory((currentHistory) => {
      const result = undoHistory(
        currentHistory,
        template
      );

      if (!result.template) {
        return currentHistory;
      }

      setTemplate(result.template);

      return result.state;
    });
  };

  // ==========================================================
  // REDO
  // ==========================================================

  const handleRedo = () => {
    setHistory((currentHistory) => {
      const result = redoHistory(
        currentHistory,
        template
      );

      if (!result.template) {
        return currentHistory;
      }

      setTemplate(result.template);

      return result.state;
    });
  };

  // ==========================================================
  // RENDER
  // ==========================================================
const handleAICommand = (command: AICommand) => {
  if (command.type === "update_props") {
    handleElementChange({
      props: command.props,
    });

    return;
  }

  if (command.type === "update_style") {
    handleElementChange({
      style: command.style,
    });

    return;
  }

  if (command.type === "move_element") {
    handleCanvasElementChange(command.elementId, {
      x: command.x,
      y: command.y,
    });

    return;
  }

  if (command.type === "resize_element") {
    handleCanvasElementChange(command.elementId, {
      width: command.width,
      height: command.height,
    });

    return;
  }
};
  return (
    <div className="flex h-screen min-w-[1280px] flex-col overflow-hidden bg-[#f3f3f3] text-[#222]">

      {/* ======================================================
          HEADER
      ======================================================= */}

      <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#dedede] bg-white px-5">

        {/* Template information */}

        <div>
          <h1 className="text-sm font-semibold">
            {template.name}
          </h1>

          <p className="text-[10px] text-[#888]">
            Scoped AI Template Editor
          </p>
        </div>

        {/* Undo / Redo */}

        <div className="flex items-center gap-1 rounded-lg border border-[#dedede] bg-[#f7f7f7] p-1">

          <button
            type="button"
            onClick={handleUndo}
            disabled={
              history.past.length === 0
            }
            className="rounded-md px-3 py-2 text-xs font-medium transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            ↶ Undo
          </button>

          <button
            type="button"
            onClick={handleRedo}
            disabled={
              history.future.length === 0
            }
            className="rounded-md px-3 py-2 text-xs font-medium transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            ↷ Redo
          </button>

        </div>

        {/* Viewport switcher */}

        <div className="flex items-center gap-1 rounded-lg border border-[#dedede] bg-[#f7f7f7] p-1">

          {(Object.keys(
            viewportLabels
          ) as Viewport[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() =>
                setViewport(item)
              }
              className={`rounded-md px-4 py-2 text-xs font-medium transition ${
                viewport === item
                  ? "bg-white text-[#ff5630] shadow-sm"
                  : "text-[#777] hover:text-[#333]"
              }`}
            >
              {viewportLabels[item]}
            </button>
          ))}

        </div>

        {/* Version */}

        <div className="text-[10px] text-[#888]">
          Version {template.version}
        </div>

      </header>

      {/* ======================================================
          MAIN EDITOR
      ======================================================= */}

      <div className="flex min-h-0 flex-1">

        {/* ==================================================
            LEFT ELEMENTS PANEL
        =================================================== */}

        <aside className="w-64 shrink-0 overflow-y-auto border-r border-[#dedede] bg-white">

          <div className="border-b border-[#eeeeee] px-4 py-3">

            <h2 className="text-xs font-semibold">
              Elements
            </h2>

            <p className="mt-1 text-[10px] text-[#999]">
              Select an element to edit
            </p>

          </div>

          <div className="space-y-1 p-2">

            {template.elements.map(
              (element) => (
                <button
                  key={element.id}
                  type="button"
                 onClick={(event) =>
                 handleSelect(
                element.id,
                event.shiftKey ||
                 event.ctrlKey ||
                event.metaKey
                )
               }
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition ${
                    selectedIds.includes(element.id)
                      ? "bg-[#fff1ed] text-[#ff5630]"
                      : "text-[#555] hover:bg-[#f5f5f5]"
                  }`}
                >

                  <span className="max-w-[170px] truncate">
                    {element.props.text ??
                      element.id}
                  </span>

                  <span className="text-[9px] text-[#aaa]">
                    {element.type}
                  </span>

                </button>
              )
            )}

          </div>

        </aside>

        {/* ==================================================
            CANVAS
        =================================================== */}

        <main className="flex min-w-0 flex-1 flex-col">

          <div className="flex h-11 shrink-0 items-center justify-between border-b border-[#dedede] bg-white px-4">

            <span className="text-xs font-medium">
              {viewportLabels[viewport]} Preview
            </span>

            <span className="text-[10px] text-[#999]">
              Click an element to select • Drag to move • Resize from corners
            </span>

          </div>

          <Canvas
         elements={template.elements}
         selectedId={selectedIds[0] ?? null}
         viewport={viewport}
         onSelect={(id) => {  
         if (id) {
          setSelectedIds([id]);
         } else {
          setSelectedIds([]);
       }
      }}
       onElementChange={
        handleCanvasElementChange
           }
        onInteractionStart={
        handleInteractionStart
       }
      onInteractionEnd={
       handleInteractionEnd
     }
     />
        </main>

        {/* ==================================================
            RIGHT SIDEBAR
        =================================================== */}

        <aside className="flex w-80 shrink-0 flex-col overflow-hidden border-l border-[#dedede] bg-white">

          {/* Properties */}

          <div className="min-h-0 flex-1 overflow-y-auto border-b border-[#dedede]">
            <div className="border-b border-[#dedede] p-4">

  <div className="mb-3">
    <h2 className="text-xs font-semibold">
      AI Assistant
    </h2>

    <p className="mt-1 text-[10px] text-[#999]">
      Describe a change for the selected element.
    </p>
  </div>

  <label
    htmlFor="ai-instruction"
    className="mb-1 block text-[10px] font-medium text-[#666]"
  >
    Instruction
  </label>

  <textarea
    id="ai-instruction"
    value={aiInstruction}
    onChange={(event) =>
      setAIInstruction(event.target.value)
    }
    placeholder="e.g. rewrite the heading"
    className="min-h-[80px] w-full resize-none rounded-md border border-[#ddd] p-2 text-xs outline-none focus:border-[#ff5630]"
  />

  <button
    type="button"
    onClick={handleGenerateAI}
    className="mt-2 w-full rounded-md bg-[#111] px-3 py-2 text-xs font-medium text-white hover:bg-[#222]"
  >
    Generate proposal
  </button>

  {aiError && (
    <p className="mt-2 text-[10px] text-red-500">
      {aiError}
    </p>
  )}

</div>
            <PropertiesPanel
              element={selectedElement}
              viewport={viewport}
              onChange={handleElementChange}
            />

          </div>

          {/* History */}

          <div className="h-[280px] shrink-0">

            <HistoryPanel
              entries={history.entries}
            />

          </div>

        </aside>

      </div>

    </div>
  );
}