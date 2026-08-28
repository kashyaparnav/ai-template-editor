import type {
  ElementStyle,
  TemplateElement,
  Viewport,
} from "@/types/element";

export function resolveElementStyle(
  element: TemplateElement,
  viewport: Viewport
): ElementStyle {
  const override = element.overrides[viewport] ?? {};

  return {
    ...element.base,
    ...override,
  };
}
