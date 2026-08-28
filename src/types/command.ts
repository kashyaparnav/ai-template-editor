import type { ElementStyle } from "@/types/element";

export type AICommand =
  | {
      type: "update_props";
      elementId: string;
      props: Record<string, unknown>;
    }
  | {
      type: "update_style";
      elementId: string;
      style: Partial<ElementStyle>;
    }
  | {
      type: "move_element";
      elementId: string;
      x?: number;
      y?: number;
    }
  | {
      type: "resize_element";
      elementId: string;
      width?: number;
      height?: number;
    }
  | {
      type: "unknown";
      message: string;
    };