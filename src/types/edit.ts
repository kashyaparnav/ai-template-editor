import type { ElementStyle } from "@/types/element";

/* ==========================================================
   AI PROPOSAL
========================================================== */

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
    style?: Partial<ElementStyle>;
    x?: number;
    y?: number;
    width?: number;
    height?: number;
  };

  baseRevision: number;
}

/* ==========================================================
   EDIT SOURCE
========================================================== */

export type EditSource =
  | "manual"
  | "ai"
  | "drag"
  | "resize"
  | "property"
  | "code"
  | "system";

/* ==========================================================
   EDIT COMMAND
========================================================== */

export type EditCommand = {
  type:
    | "update_props"
    | "update_style"
    | "move_element"
    | "resize_element";

  targetIds: string[];

  changes: {
    props?: Record<string, unknown>;
    style?: Partial<ElementStyle>;
  };
};