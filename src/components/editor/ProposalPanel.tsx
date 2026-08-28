"use client";

import { useEffect, useState } from "react";
import type {
  ElementStyle,
  TemplateElement,
  Viewport,
} from "@/types/element";

interface PropertiesPanelProps {
  element: TemplateElement | null;
  viewport: Viewport;
  onChange: (
    changes: {
      props?: Record<string, unknown>;
      style?: Partial<ElementStyle>;
    }
  ) => void;
}

export default function PropertiesPanel({
  element,
  viewport,
  onChange,
}: PropertiesPanelProps) {
  const [text, setText] = useState("");
  const [x, setX] = useState("");
  const [y, setY] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [fontSize, setFontSize] = useState("");
  const [fontWeight, setFontWeight] = useState("");
  const [color, setColor] = useState("");
  const [backgroundColor, setBackgroundColor] =
    useState("");
  const [padding, setPadding] = useState("");
  const [borderRadius, setBorderRadius] = useState("");

  useEffect(() => {
    if (!element) {
      return;
    }

    const override =
      element.overrides?.[viewport] ?? {};

    const style = {
      ...element.base,
      ...override,
    };

    setText(element.props.text ?? "");
    setX(String(style.x ?? ""));
    setY(String(style.y ?? ""));
    setWidth(String(style.width ?? ""));
    setHeight(String(style.height ?? ""));
    setFontSize(String(style.fontSize ?? ""));
    setFontWeight(String(style.fontWeight ?? ""));
    setColor(style.color ?? "");
    setBackgroundColor(
      style.backgroundColor ?? ""
    );
    setPadding(String(style.padding ?? ""));
    setBorderRadius(
      String(style.borderRadius ?? "")
    );
  }, [element, viewport]);

  if (!element) {
    return (
      <aside className="w-72 shrink-0 border-l border-[#dedede] bg-white">
        <div className="border-b border-[#eeeeee] px-4 py-3">
          <h2 className="text-xs font-semibold">
            Properties
          </h2>
        </div>

        <div className="px-4 py-10 text-center text-xs text-[#999]">
          Select an element to view its properties.
        </div>
      </aside>
    );
  }

  const numberValue = (value: string) => {
    const parsed = Number(value);

    return Number.isFinite(parsed)
      ? parsed
      : undefined;
  };

  const updateStyle = (
    key: keyof ElementStyle,
    value: string
  ) => {
    const parsed = numberValue(value);

    if (parsed === undefined) {
      return;
    }

    onChange({
      style: {
        [key]: parsed,
      },
    });
  };

  const updateText = (value: string) => {
    setText(value);

    onChange({
      props: {
        text: value,
      },
    });
  };

  const inputClass =
    "mt-1 h-9 w-full rounded-md border border-[#dddddd] bg-white px-2 text-xs outline-none focus:border-[#ff5630]";

  const labelClass =
    "text-[10px] font-medium text-[#666]";

  return (
    <aside className="w-72 shrink-0 overflow-y-auto border-l border-[#dedede] bg-white">
      {/* Header */}
      <div className="border-b border-[#eeeeee] px-4 py-3">
        <h2 className="text-xs font-semibold">
          Properties
        </h2>

        <p className="mt-1 text-[10px] text-[#999]">
          {element.type} · {element.id}
        </p>
      </div>

      <div className="space-y-5 p-4">
        {/* Content */}
        {element.props.text !== undefined && (
          <section>
            <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[#999]">
              Content
            </h3>

            <label className={labelClass}>
              Text
            </label>

            <textarea
              value={text}
              onChange={(event) =>
                updateText(event.target.value)
              }
              className="mt-1 min-h-20 w-full resize-y rounded-md border border-[#dddddd] p-2 text-xs outline-none focus:border-[#ff5630]"
            />
          </section>
        )}

        {/* Position */}
        <section>
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[#999]">
            Position
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>
                X (%)
              </label>

              <input
                type="number"
                value={x}
                onChange={(event) => {
                  setX(event.target.value);
                  updateStyle(
                    "x",
                    event.target.value
                  );
                }}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Y (%)
              </label>

              <input
                type="number"
                value={y}
                onChange={(event) => {
                  setY(event.target.value);
                  updateStyle(
                    "y",
                    event.target.value
                  );
                }}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Size */}
        <section>
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[#999]">
            Size
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>
                Width (%)
              </label>

              <input
                type="number"
                value={width}
                onChange={(event) => {
                  setWidth(event.target.value);
                  updateStyle(
                    "width",
                    event.target.value
                  );
                }}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Height (%)
              </label>

              <input
                type="number"
                value={height}
                onChange={(event) => {
                  setHeight(event.target.value);
                  updateStyle(
                    "height",
                    event.target.value
                  );
                }}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Typography */}
        {(element.type === "heading" ||
          element.type === "text" ||
          element.type === "button") && (
          <section>
            <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[#999]">
              Typography
            </h3>

            <div className="space-y-3">
              <div>
                <label className={labelClass}>
                  Font Size
                </label>

                <input
                  type="number"
                  value={fontSize}
                  onChange={(event) => {
                    setFontSize(event.target.value);
                    updateStyle(
                      "fontSize",
                      event.target.value
                    );
                  }}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Font Weight
                </label>

                <input
                  type="number"
                  value={fontWeight}
                  onChange={(event) => {
                    setFontWeight(
                      event.target.value
                    );

                    updateStyle(
                      "fontWeight",
                      event.target.value
                    );
                  }}
                  className={inputClass}
                />
              </div>
            </div>
          </section>
        )}

        {/* Colors */}
        <section>
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[#999]">
            Appearance
          </h3>

          <div className="space-y-3">
            <div>
              <label className={labelClass}>
                Text Color
              </label>

              <div className="mt-1 flex gap-2">
                <input
                  type="color"
                  value={
                    /^#[0-9a-fA-F]{6}$/.test(color)
                      ? color
                      : "#111111"
                  }
                  onChange={(event) => {
                    setColor(event.target.value);

                    onChange({
                      style: {
                        color: event.target.value,
                      },
                    });
                  }}
                  className="h-9 w-10 cursor-pointer rounded border border-[#ddd] p-1"
                />

                <input
                  type="text"
                  value={color}
                  onChange={(event) => {
                    setColor(event.target.value);

                    onChange({
                      style: {
                        color: event.target.value,
                      },
                    });
                  }}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Background
              </label>

              <div className="mt-1 flex gap-2">
                <input
                  type="color"
                  value={
                    /^#[0-9a-fA-F]{6}$/.test(
                      backgroundColor
                    )
                      ? backgroundColor
                      : "#ffffff"
                  }
                  onChange={(event) => {
                    setBackgroundColor(
                      event.target.value
                    );

                    onChange({
                      style: {
                        backgroundColor:
                          event.target.value,
                      },
                    });
                  }}
                  className="h-9 w-10 cursor-pointer rounded border border-[#ddd] p-1"
                />

                <input
                  type="text"
                  value={backgroundColor}
                  onChange={(event) => {
                    setBackgroundColor(
                      event.target.value
                    );

                    onChange({
                      style: {
                        backgroundColor:
                          event.target.value,
                      },
                    });
                  }}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Spacing */}
        <section>
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-[#999]">
            Spacing
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>
                Padding
              </label>

              <input
                type="number"
                value={padding}
                onChange={(event) => {
                  setPadding(event.target.value);
                  updateStyle(
                    "padding",
                    event.target.value
                  );
                }}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>
                Radius
              </label>

              <input
                type="number"
                value={borderRadius}
                onChange={(event) => {
                  setBorderRadius(
                    event.target.value
                  );

                  updateStyle(
                    "borderRadius",
                    event.target.value
                  );
                }}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Metadata */}
        <section className="rounded-md bg-[#f7f7f7] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#888]">
              Viewport
            </span>

            <span className="text-[10px] font-medium capitalize">
              {viewport}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10px] text-[#888]">
              Revision
            </span>

            <span className="text-[10px] font-medium">
              {element.revision}
            </span>
          </div>
        </section>
      </div>
    </aside>
  );
}
