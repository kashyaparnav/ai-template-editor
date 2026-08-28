"use client";

import type {
  ElementStyle,
  TemplateElement,
  Viewport,
} from "@/types/element";

interface PropertiesPanelProps {
  element: TemplateElement | null;
  viewport: Viewport;
  onChange: (changes: {
    props?: Record<string, unknown>;
    style?: Partial<ElementStyle>;
  }) => void;
}

const viewportLabels: Record<Viewport, string> = {
  desktop: "Desktop",
  tablet: "Tablet",
  mobile: "Mobile",
};

export default function PropertiesPanel({
  element,
  viewport,
  onChange,
}: PropertiesPanelProps) {
  if (!element) {
    return (
      <div className="h-full">
        <div className="border-b border-[#eeeeee] px-4 py-3">
          <h2 className="text-xs font-semibold">Properties</h2>
        </div>

        <div className="px-4 py-10 text-center text-xs text-[#999]">
          Select an element to edit its properties.
        </div>
      </div>
    );
  }

  const currentStyle: ElementStyle = {
    ...element.base,
    ...(element.overrides?.[viewport] ?? {}),
  };

  const updateStyle = (
    key: keyof ElementStyle,
    value: number | string
  ) => {
    onChange({
      style: {
        [key]: value,
      },
    });
  };

  const updateText = (value: string) => {
    onChange({
      props: {
        text: value,
      },
    });
  };

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="border-b border-[#eeeeee] px-4 py-3">
        <h2 className="text-xs font-semibold">Properties</h2>

        <p className="mt-1 text-[10px] text-[#999]">
          Editing: {viewportLabels[viewport]}
        </p>
      </div>

      <div className="space-y-5 p-4">

        {/* Element information */}
        <section>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#999]">
            Element
          </p>

          <div className="mt-2 rounded-md bg-[#f7f7f7] p-3">
            <p className="text-xs font-semibold text-[#333]">
              {element.id}
            </p>

            <p className="mt-1 text-[10px] text-[#888]">
              Type: {element.type}
            </p>

            <p className="mt-1 text-[10px] text-[#888]">
              Revision: {element.revision}
            </p>
          </div>
        </section>

        {/* Text */}
        {(element.type === "heading" ||
          element.type === "text" ||
          element.type === "button") && (
          <section>
            <label className="text-[10px] font-semibold text-[#555]">
              Text
            </label>

            <textarea
              value={element.props.text ?? ""}
              onChange={(event) =>
                updateText(event.target.value)
              }
              rows={4}
              className="mt-1 w-full resize-none rounded-md border border-[#ddd] bg-white p-2 text-xs outline-none focus:border-[#ff5630]"
              placeholder="Enter text..."
            />
          </section>
        )}

        {/* Image */}
        {element.type === "image" && (
          <section>
            <label className="text-[10px] font-semibold text-[#555]">
              Image URL
            </label>

            <input
              type="text"
              value={element.props.src ?? ""}
              onChange={(event) =>
                onChange({
                  props: {
                    src: event.target.value,
                  },
                })
              }
              className="mt-1 w-full rounded-md border border-[#ddd] p-2 text-xs outline-none focus:border-[#ff5630]"
              placeholder="https://..."
            />

            <label className="mt-3 block text-[10px] font-semibold text-[#555]">
              Alt text
            </label>

            <input
              type="text"
              value={element.props.alt ?? ""}
              onChange={(event) =>
                onChange({
                  props: {
                    alt: event.target.value,
                  },
                })
              }
              className="mt-1 w-full rounded-md border border-[#ddd] p-2 text-xs outline-none focus:border-[#ff5630]"
              placeholder="Image description"
            />
          </section>
        )}

        {/* Position */}
        <section>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#999]">
            Position
          </p>

          <div className="mt-2 grid grid-cols-2 gap-3">

            <NumberField
              label="X"
              value={currentStyle.x}
              onChange={(value) =>
                updateStyle("x", value)
              }
            />

            <NumberField
              label="Y"
              value={currentStyle.y}
              onChange={(value) =>
                updateStyle("y", value)
              }
            />

            <NumberField
              label="Width"
              value={currentStyle.width}
              onChange={(value) =>
                updateStyle("width", value)
              }
            />

            <NumberField
              label="Height"
              value={currentStyle.height}
              onChange={(value) =>
                updateStyle("height", value)
              }
            />
          </div>
        </section>

        {/* Typography */}
        {(element.type === "heading" ||
          element.type === "text" ||
          element.type === "button") && (
          <section>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#999]">
              Typography
            </p>

            <div className="mt-2 grid grid-cols-2 gap-3">

              <NumberField
                label="Font size"
                value={currentStyle.fontSize ?? 16}
                onChange={(value) =>
                  updateStyle("fontSize", value)
                }
              />

              <NumberField
                label="Font weight"
                value={currentStyle.fontWeight ?? 400}
                onChange={(value) =>
                  updateStyle("fontWeight", value)
                }
              />
            </div>

            <div className="mt-3">
              <label className="text-[10px] text-[#777]">
                Text color
              </label>

              <input
                type="text"
                value={currentStyle.color ?? "#111111"}
                onChange={(event) =>
                  updateStyle(
                    "color",
                    event.target.value
                  )
                }
                className="mt-1 w-full rounded-md border border-[#ddd] p-2 text-xs outline-none focus:border-[#ff5630]"
              />
            </div>
          </section>
        )}

        {/* Appearance */}
        <section>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#999]">
            Appearance
          </p>

          <div className="mt-2">

            <label className="text-[10px] text-[#777]">
              Background
            </label>

            <input
              type="text"
              value={
                currentStyle.backgroundColor ?? ""
              }
              onChange={(event) =>
                updateStyle(
                  "backgroundColor",
                  event.target.value
                )
              }
              className="mt-1 w-full rounded-md border border-[#ddd] p-2 text-xs outline-none focus:border-[#ff5630]"
              placeholder="#ffffff"
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">

            <NumberField
              label="Padding"
              value={currentStyle.padding ?? 0}
              onChange={(value) =>
                updateStyle("padding", value)
              }
            />

            <NumberField
              label="Radius"
              value={currentStyle.borderRadius ?? 0}
              onChange={(value) =>
                updateStyle("borderRadius", value)
              }
            />
          </div>
        </section>

        {/* Responsive */}
        <section>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#999]">
            Responsive
          </p>

          <div className="mt-2 rounded-md bg-[#f7f7f7] p-3">

            <p className="text-[10px] font-medium text-[#555]">
              Current viewport
            </p>

            <p className="mt-1 text-xs font-semibold text-[#ff5630]">
              {viewportLabels[viewport]}
            </p>

            <div className="mt-3 space-y-1 text-[10px] text-[#777]">
              <p>
                Desktop:{" "}
                {element.overrides?.desktop
                  ? "Custom values"
                  : "Base values"}
              </p>

              <p>
                Tablet:{" "}
                {element.overrides?.tablet
                  ? "Custom values"
                  : "Base values"}
              </p>

              <p>
                Mobile:{" "}
                {element.overrides?.mobile
                  ? "Custom values"
                  : "Base values"}
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

function NumberField({
  label,
  value,
  onChange,
}: NumberFieldProps) {
  return (
    <div>
      <label className="text-[10px] text-[#777]">
        {label}
      </label>

      <input
        type="number"
        value={value}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
        className="mt-1 w-full rounded-md border border-[#ddd] p-2 text-xs outline-none focus:border-[#ff5630]"
      />
    </div>
  );
}