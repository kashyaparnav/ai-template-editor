import type {
  ViewportScope,
  ElementStyle,
} from "./element";
import type { EditSource } from "./edit";

export interface RevisionEntry {
  id: string;

  elementId: string;

  viewport: ViewportScope;

  source: EditSource;

  revision: number;

  before: {
    props?: Record<string, unknown>;
    style?: Partial<ElementStyle>;
  };

  after: {
    props?: Record<string, unknown>;
    style?: Partial<ElementStyle>;
  };

  timestamp: number;
}
