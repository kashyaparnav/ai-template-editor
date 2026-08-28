"use client";

import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";

import type {
  ElementStyle,
  TemplateElement,
  Viewport,
} from "@/types/element";

interface CanvasElementProps {
  element: TemplateElement;
  viewport: Viewport;
  selected: boolean;

  onSelect: (id: string) => void;

  onElementChange?: (
    elementId: string,
    changes: {
      x?: number;
      y?: number;
      width?: number;
      height?: number;
    }
  ) => void;

  onInteractionStart?: (
    elementId: string
  ) => void;

  onInteractionEnd?: (
    elementId: string
  ) => void;
}

type ResizeDirection =
  | "nw"
  | "ne"
  | "sw"
  | "se";

type PositionSize = {
  x: number;
  y: number;
  width: number;
  height: number;
};

function getStyle(
  element: TemplateElement,
  viewport: Viewport
): ElementStyle {
  return {
    ...element.base,
    ...(element.overrides?.[viewport] ?? {}),
  };
}

function clamp(
  value: number,
  min: number,
  max: number
) {
  return Math.min(Math.max(value, min), max);
}

export default function CanvasElement({
  element,
  viewport,
  selected,
  onSelect,
  onElementChange,
  onInteractionStart,
  onInteractionEnd,
}: CanvasElementProps) {
  const style = getStyle(element, viewport);

  const positionSize: PositionSize = {
    x: style.x,
    y: style.y,
    width: style.width,
    height: style.height,
  };

  // ==========================================================
  // DRAG
  // ==========================================================

  const handlePointerDown = (
    event: ReactPointerEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    event.stopPropagation();

    onSelect(element.id);

    if (!onElementChange) {
      return;
    }

    const canvas =
      event.currentTarget.parentElement;

    if (!canvas) {
      return;
    }

    const canvasRect =
      canvas.getBoundingClientRect();

    const startMouseX = event.clientX;
    const startMouseY = event.clientY;

    const startX = positionSize.x;
    const startY = positionSize.y;

    onInteractionStart?.(element.id);

    const handleMove = (
      moveEvent: PointerEvent
    ) => {
      const deltaX =
        ((moveEvent.clientX - startMouseX) /
          canvasRect.width) *
        100;

      const deltaY =
        ((moveEvent.clientY - startMouseY) /
          canvasRect.height) *
        100;

      const newX = clamp(
        startX + deltaX,
        0,
        100 - positionSize.width
      );

      const newY = clamp(
        startY + deltaY,
        0,
        100 - positionSize.height
      );

      onElementChange(element.id, {
        x: newX,
        y: newY,
      });
    };

    const handleUp = () => {
      window.removeEventListener(
        "pointermove",
        handleMove
      );

      window.removeEventListener(
        "pointerup",
        handleUp
      );

      onInteractionEnd?.(element.id);
    };

    window.addEventListener(
      "pointermove",
      handleMove
    );

    window.addEventListener(
      "pointerup",
      handleUp,
      { once: true }
    );
  };

  // ==========================================================
  // RESIZE
  // ==========================================================

  const handleResizeStart = (
    event: ReactPointerEvent<HTMLSpanElement>,
    direction: ResizeDirection
  ) => {
    event.preventDefault();
    event.stopPropagation();

    onSelect(element.id);

    if (!onElementChange) {
      return;
    }

    const canvas =
      event.currentTarget.parentElement
        ?.parentElement;

    if (!canvas) {
      return;
    }

    const canvasRect =
      canvas.getBoundingClientRect();

    const startMouseX = event.clientX;
    const startMouseY = event.clientY;

    const startX = positionSize.x;
    const startY = positionSize.y;
    const startWidth = positionSize.width;
    const startHeight = positionSize.height;

    const minWidth = 5;
    const minHeight = 5;

    onInteractionStart?.(element.id);

    const handleMove = (
      moveEvent: PointerEvent
    ) => {
      const deltaX =
        ((moveEvent.clientX - startMouseX) /
          canvasRect.width) *
        100;

      const deltaY =
        ((moveEvent.clientY - startMouseY) /
          canvasRect.height) *
        100;

      let x = startX;
      let y = startY;
      let width = startWidth;
      let height = startHeight;

      // ------------------------------------------------------
      // NORTH WEST
      // ------------------------------------------------------

      if (direction === "nw") {
        x = clamp(
          startX + deltaX,
          0,
          startX + startWidth - minWidth
        );

        y = clamp(
          startY + deltaY,
          0,
          startY + startHeight - minHeight
        );

        width =
          startWidth -
          (x - startX);

        height =
          startHeight -
          (y - startY);
      }

      // ------------------------------------------------------
      // NORTH EAST
      // ------------------------------------------------------

      if (direction === "ne") {
        y = clamp(
          startY + deltaY,
          0,
          startY + startHeight - minHeight
        );

        width = clamp(
          startWidth + deltaX,
          minWidth,
          100 - startX
        );

        height =
          startHeight -
          (y - startY);
      }

      // ------------------------------------------------------
      // SOUTH WEST
      // ------------------------------------------------------

      if (direction === "sw") {
        x = clamp(
          startX + deltaX,
          0,
          startX + startWidth - minWidth
        );

        width =
          startWidth -
          (x - startX);

        height = clamp(
          startHeight + deltaY,
          minHeight,
          100 - startY
        );
      }

      // ------------------------------------------------------
      // SOUTH EAST
      // ------------------------------------------------------

      if (direction === "se") {
        width = clamp(
          startWidth + deltaX,
          minWidth,
          100 - startX
        );

        height = clamp(
          startHeight + deltaY,
          minHeight,
          100 - startY
        );
      }

      onElementChange(element.id, {
        x,
        y,
        width,
        height,
      });
    };

    const handleUp = () => {
      window.removeEventListener(
        "pointermove",
        handleMove
      );

      window.removeEventListener(
        "pointerup",
        handleUp
      );

      onInteractionEnd?.(element.id);
    };

    window.addEventListener(
      "pointermove",
      handleMove
    );

    window.addEventListener(
      "pointerup",
      handleUp,
      { once: true }
    );
  };

  // ==========================================================
  // COMMON STYLE
  // ==========================================================

  const wrapperStyle: CSSProperties = {
    position: "absolute",

    left: `${style.x}%`,
    top: `${style.y}%`,

    width: `${style.width}%`,
    height: `${style.height}%`,

    backgroundColor: style.backgroundColor,

    borderRadius: style.borderRadius,

    zIndex: style.zIndex,

    boxSizing: "border-box",

    margin: 0,

    cursor: selected
      ? "move"
      : "pointer",

    touchAction: "none",
  };

  // ==========================================================
  // CONTENT
  // ==========================================================

  let content: ReactNode = null;

  switch (element.type) {
    case "section":
    case "container":
      content = null;
      break;

    case "heading":
      content = (
        <h2
          className="m-0 h-full w-full overflow-hidden"
          style={{
            fontSize: style.fontSize,
            fontWeight: style.fontWeight,
            color: style.color,
            padding: style.padding,
            lineHeight: 1.15,
            boxSizing: "border-box",
          }}
        >
          {element.props.text ??
            "Heading"}
        </h2>
      );
      break;

    case "text":
      content = (
        <p
          className="m-0 h-full w-full overflow-hidden"
          style={{
            fontSize: style.fontSize,
            fontWeight: style.fontWeight,
            color: style.color,
            padding: style.padding,
            lineHeight: 1.5,
            boxSizing: "border-box",
          }}
        >
          {element.props.text ??
            "Text"}
        </p>
      );
      break;

    case "button":
      content = (
        <button
          type="button"
          className="h-full w-full border-0"
          style={{
            fontSize: style.fontSize,
            fontWeight: style.fontWeight,
            color: style.color,
            backgroundColor:
              style.backgroundColor,
            padding: style.padding,
            borderRadius:
              style.borderRadius,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            whiteSpace: "nowrap",
            boxSizing: "border-box",
          }}
        >
          {element.props.text ??
            "Button"}
        </button>
      );
      break;

    case "image":
      content = (
        <img
          src={element.props.src ?? ""}
          alt={element.props.alt ?? ""}
          draggable={false}
          className="block h-full w-full object-cover"
        />
      );
      break;

    default:
      content = null;
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div
      style={wrapperStyle}
      onPointerDown={handlePointerDown}
    >
      {content}

      {/* Selection */}
      {selected && (
        <>
          <div className="pointer-events-none absolute inset-0 outline outline-2 outline-[#ff5630] outline-offset-1" />

          {/* TOP LEFT */}
          <span
            className="absolute -left-1.5 -top-1.5 z-[10000] h-3 w-3 cursor-nwse-resize rounded-full border border-white bg-[#ff5630]"
            onPointerDown={(event) =>
              handleResizeStart(
                event,
                "nw"
              )
            }
          />

          {/* TOP RIGHT */}
          <span
            className="absolute -right-1.5 -top-1.5 z-[10000] h-3 w-3 cursor-nesw-resize rounded-full border border-white bg-[#ff5630]"
            onPointerDown={(event) =>
              handleResizeStart(
                event,
                "ne"
              )
            }
          />

          {/* BOTTOM LEFT */}
          <span
            className="absolute -bottom-1.5 -left-1.5 z-[10000] h-3 w-3 cursor-nesw-resize rounded-full border border-white bg-[#ff5630]"
            onPointerDown={(event) =>
              handleResizeStart(
                event,
                "sw"
              )
            }
          />

          {/* BOTTOM RIGHT */}
          <span
            className="absolute -bottom-1.5 -right-1.5 z-[10000] h-3 w-3 cursor-nwse-resize rounded-full border border-white bg-[#ff5630]"
            onPointerDown={(event) =>
              handleResizeStart(
                event,
                "se"
              )
            }
          />
        </>
      )}
    </div>
  );
}