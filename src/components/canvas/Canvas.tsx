"use client";

import type {
  ElementStyle,
  TemplateElement,
  Viewport,
} from "@/types/element";

import CanvasElement from "./CanvasElement";
import SelectionBox from "./SelectionBox";

interface CanvasProps {
  elements: TemplateElement[];
  selectedId: string | null;
  viewport: Viewport;
  onSelect: (id: string | null) => void;

  onElementChange?: (
    elementId: string,
    changes: Partial<
      Pick<
        ElementStyle,
        "x" | "y" | "width" | "height"
      >
    >
  ) => void;

  onInteractionStart?: (
    elementId: string
  ) => void;

  onInteractionEnd?: (
    elementId: string
  ) => void;
}

const VIEWPORT_WIDTH: Record<
  Viewport,
  number
> = {
  desktop: 1200,
  tablet: 768,
  mobile: 390,
};

const VIEWPORT_HEIGHT = 760;

export default function Canvas({
  elements,
  selectedId,
  viewport,
  onSelect,
  onElementChange,
  onInteractionStart,
  onInteractionEnd,
}: CanvasProps) {
  const canvasWidth =
    VIEWPORT_WIDTH[viewport];

  const selectedElement =
    elements.find(
      (element) =>
        element.id === selectedId
    );

  const selectedStyle =
    selectedElement
      ? {
          ...selectedElement.base,
          ...(selectedElement.overrides?.[
            viewport
          ] ?? {}),
        }
      : null;

  return (
    <div className="flex min-h-0 flex-1 overflow-auto bg-[#f3f3f3] p-8">
      <div
        className="relative mx-auto shrink-0 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
        style={{
          width: canvasWidth,
          minHeight: VIEWPORT_HEIGHT,
        }}
        onClick={() => onSelect(null)}
      >
        {elements.map((element) => (
          <CanvasElement
            key={element.id}
            element={element}
            viewport={viewport}
            selected={
              selectedId === element.id
            }
            onSelect={onSelect}
            onElementChange={
              onElementChange
            }
            onInteractionStart={
              onInteractionStart
            }
            onInteractionEnd={
              onInteractionEnd
            }
          />
        ))}

        {selectedStyle && (
          <SelectionBox
            x={selectedStyle.x}
            y={selectedStyle.y}
            width={selectedStyle.width}
            height={selectedStyle.height}
          />
        )}
      </div>
    </div>
  );
}