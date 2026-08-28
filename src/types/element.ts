export type ElementType =
  | "section"
  | "container"
  | "heading"
  | "text"
  | "button"
  | "image";

export type Viewport =
  | "desktop"
  | "tablet"
  | "mobile";

export type ViewportScope =
  | "all"
  | "desktop"
  | "tablet"
  | "mobile";

export interface ElementStyle {
  x: number;
  y: number;
  width: number;
  height: number;

  fontSize?: number;
  fontWeight?: number;
  color?: string;
  backgroundColor?: string;

  padding?: number;
  borderRadius?: number;

  zIndex?: number;
}

export interface TemplateElement {
  id: string;
  type: ElementType;

  props: {
    text?: string;
    src?: string;
    href?: string;
    alt?: string;
  };

  base: ElementStyle;

  overrides: {
    desktop?: Partial<ElementStyle>;
    tablet?: Partial<ElementStyle>;
    mobile?: Partial<ElementStyle>;
  };

  revision: number;
}
