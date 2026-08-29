import type { TemplateModel } from "@/types/template";
import type { TemplateElement } from "@/types/element";

export type AIProposalType =
  | "update_props"
  | "update_style"
  | "move_element"
  | "resize_element"
  | "unknown";

export interface AIProposal {
  id: string;

  type: AIProposalType;

  elementId: string;

  viewport: "desktop" | "tablet" | "mobile";

  reason: string;

  before: {
    props?: Record<string, unknown>;
    style?: Record<string, unknown>;
  };

  after: {
    props?: Record<string, unknown>;
    style?: Record<string, unknown>;

    x?: number;
    y?: number;

    width?: number;
    height?: number;
  };

  baseRevision: number;
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/[“”"]/g, "")
    .trim();
}

function findElement(
  template: TemplateModel,
  elementId: string
): TemplateElement | null {
  return (
    template.elements.find(
      (element) => element.id === elementId
    ) ?? null
  );
}

export function generateAIProposal({
  template,
  selectedIds,
  instruction,
  viewport,
}: {
  template: TemplateModel;
  selectedIds: string[];
  instruction: string;
  viewport: "desktop" | "tablet" | "mobile";
}): AIProposal[] {
  const text = normalize(instruction);

  if (selectedIds.length === 0) {
    return [];
  }

  const selectedElements = selectedIds
    .map((id) => findElement(template, id))
    .filter(
      (element): element is TemplateElement =>
        element !== null
    );

  if (selectedElements.length === 0) {
    return [];
  }

  const proposals: AIProposal[] = [];

  // ==========================================================
  // CONTENT REWRITE
  // ==========================================================

  if (
    text.includes("rewrite") ||
    text.includes("change text") ||
    text.includes("make text")
  ) {
    selectedElements.forEach((element) => {
      if (typeof element.props.text !== "string") {
        return;
      }

      const currentText = element.props.text;

      const newText =
        element.type === "heading"
          ? "Grow your business faster"
          : "Simple tools designed to help your business grow.";

      proposals.push({
        id: `${element.id}-content`,

        type: "update_props",

        elementId: element.id,

        viewport,

        reason:
          "Rewrite the selected element content.",

        before: {
          props: {
            text: currentText,
          },
        },

        after: {
          props: {
            text: newText,
          },
        },

        baseRevision: element.revision,
      });
    });

    return proposals;
  }

  // ==========================================================
  // STYLE CHANGE
  // ==========================================================

  if (
    text.includes("bold") ||
    text.includes("bigger") ||
    text.includes("font")
  ) {
    selectedElements.forEach((element) => {
      const currentStyle =
        viewport === "desktop"
          ? element.base
          : {
              ...element.base,
              ...(element.overrides?.[viewport] ?? {}),
            };

      proposals.push({
        id: `${element.id}-style`,

        type: "update_style",

        elementId: element.id,

        viewport,

        reason:
          "Increase the visual emphasis of the selected element.",

        before: {
          style: {
            fontSize: currentStyle.fontSize,
            fontWeight: currentStyle.fontWeight,
          },
        },

        after: {
          style: {
            fontSize:
              typeof currentStyle.fontSize === "number"
                ? currentStyle.fontSize + 8
                : 56,

            fontWeight: 700,
          },
        },

        baseRevision: element.revision,
      });
    });

    return proposals;
  }

  // ==========================================================
  // MOVE RIGHT
  // ==========================================================

  if (
    text.includes("move right") ||
    text.includes("shift right")
  ) {
    selectedElements.forEach((element) => {
      const currentStyle =
        viewport === "desktop"
          ? element.base
          : {
              ...element.base,
              ...(element.overrides?.[viewport] ?? {}),
            };

      proposals.push({
        id: `${element.id}-move-right`,

        type: "move_element",

        elementId: element.id,

        viewport,

        reason:
          "Move the selected element 40px to the right.",

        before: {
          style: {
            x: currentStyle.x,
            y: currentStyle.y,
          },
        },

        after: {
          x:
            typeof currentStyle.x === "number"
              ? currentStyle.x + 40
              : 40,

          y: currentStyle.y,
        },

        baseRevision: element.revision,
      });
    });

    return proposals;
  }

  // ==========================================================
  // MOVE DOWN
  // ==========================================================

  if (
    text.includes("move down") ||
    text.includes("shift down")
  ) {
    selectedElements.forEach((element) => {
      const currentStyle =
        viewport === "desktop"
          ? element.base
          : {
              ...element.base,
              ...(element.overrides?.[viewport] ?? {}),
            };

      proposals.push({
        id: `${element.id}-move-down`,

        type: "move_element",

        elementId: element.id,

        viewport,

        reason:
          "Move the selected element 40px downward.",

        before: {
          style: {
            x: currentStyle.x,
            y: currentStyle.y,
          },
        },

        after: {
          x: currentStyle.x,

          y:
            typeof currentStyle.y === "number"
              ? currentStyle.y + 40
              : 40,
        },

        baseRevision: element.revision,
      });
    });

    return proposals;
  }

  // ==========================================================
  // RESIZE
  // ==========================================================

  if (
    text.includes("make wider") ||
    text.includes("increase width") ||
    text.includes("wider")
  ) {
    selectedElements.forEach((element) => {
      const currentStyle =
        viewport === "desktop"
          ? element.base
          : {
              ...element.base,
              ...(element.overrides?.[viewport] ?? {}),
            };

      proposals.push({
        id: `${element.id}-resize`,

        type: "resize_element",

        elementId: element.id,

        viewport,

        reason:
          "Increase the selected element width.",

        before: {
          style: {
            width: currentStyle.width,
            height: currentStyle.height,
          },
        },

        after: {
          width:
            typeof currentStyle.width === "number"
              ? currentStyle.width + 80
              : 400,

          height: currentStyle.height,
        },

        baseRevision: element.revision,
      });
    });

    return proposals;
  }

  // ==========================================================
  // SAFE FAILURE
  // ==========================================================

  return [
    {
      id: "unknown-command",

      type: "unknown",

      elementId: selectedElements[0].id,

      viewport,

      reason:
        "I couldn't map this instruction to a supported demo operation.",

      before: {},

      after: {},

      baseRevision: selectedElements[0].revision,
    },
  ];
}

// ==========================================================
// LEGACY / COMPATIBILITY HELPER
// ==========================================================

export function parseAICommand(
  prompt: string,
  template: TemplateModel
): AIProposal[] {
  return generateAIProposal({
    template,
    selectedIds: [],
    instruction: prompt,
    viewport: "desktop",
  });
}