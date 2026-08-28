import type { TemplateModel } from "@/types/template";
import type { EditCommand } from "@/types/edit";

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

const allowedStyleFields = new Set([
  "x",
  "y",
  "width",
  "height",
  "fontSize",
  "fontWeight",
  "color",
  "backgroundColor",
  "padding",
  "borderRadius",
  "zIndex",
]);

const allowedPropFields = new Set([
  "text",
  "src",
  "href",
  "alt",
]);

export function validateEditCommand(
  template: TemplateModel,
  command: EditCommand,
  selectedIds: string[]
): ValidationResult {
  if (!command.targetIds.length) {
    return {
      valid: false,
      error: "No target elements provided.",
    };
  }

  // Every target must be selected.
  for (const targetId of command.targetIds) {
    if (!selectedIds.includes(targetId)) {
      return {
        valid: false,
        error: `Element ${targetId} is not selected.`,
      };
    }
  }

  // Every target must exist.
  for (const targetId of command.targetIds) {
    const element = template.elements.find(
      (item) => item.id === targetId
    );

    if (!element) {
      return {
        valid: false,
        error: `Unknown element: ${targetId}`,
      };
    }
  }

  // Validate style fields.
  if (command.changes.style) {
    for (const key of Object.keys(command.changes.style)) {
      if (!allowedStyleFields.has(key)) {
        return {
          valid: false,
          error: `Style field "${key}" is not editable.`,
        };
      }
    }
  }

  // Validate prop fields.
  if (command.changes.props) {
    for (const key of Object.keys(command.changes.props)) {
      if (!allowedPropFields.has(key)) {
        return {
          valid: false,
          error: `Property "${key}" is not editable.`,
        };
      }
    }
  }

  // Validate numeric style values.
  if (command.changes.style) {
    for (const [key, value] of Object.entries(
      command.changes.style
    )) {
      if (
        [
          "x",
          "y",
          "width",
          "height",
          "fontSize",
          "fontWeight",
          "padding",
          "borderRadius",
          "zIndex",
        ].includes(key)
      ) {
        if (
          typeof value !== "number" ||
          !Number.isFinite(value)
        ) {
          return {
            valid: false,
            error: `${key} must be a valid number.`,
          };
        }
      }
    }
  }

  return {
    valid: true,
  };
}
