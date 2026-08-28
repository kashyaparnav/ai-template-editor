import type {
  ElementStyle,
  ViewportScope,
} from "./element";

export type EditSource =
  | "manual"
  | "code"
  | "ai"
  | "restore";

export interface EditCommand {
  id: string;

  source: EditSource;

  targetIds: string[];

  viewport: ViewportScope;

  baseRevision: number;

  changes: {
    props?: Record<string, unknown>;
    style?: Partial<ElementStyle>;
  };
}
