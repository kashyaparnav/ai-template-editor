import type { TemplateModel } from "@/types/template";
import type { RevisionEntry } from "@/types/history";

export interface HistoryState {
  past: TemplateModel[];
  future: TemplateModel[];
  entries: RevisionEntry[];
}

export const createHistoryState = (): HistoryState => {
  return {
    past: [],
    future: [],
    entries: [],
  };
};

export function pushHistory(
  state: HistoryState,
  previousTemplate: TemplateModel,
  entry?: RevisionEntry
): HistoryState {
  return {
    past: [...state.past, previousTemplate],
    future: [],
    entries: entry
      ? [...state.entries, entry]
      : state.entries,
  };
}

export function undoHistory(
  state: HistoryState,
  currentTemplate: TemplateModel
): {
  state: HistoryState;
  template: TemplateModel | null;
} {
  if (state.past.length === 0) {
    return {
      state,
      template: null,
    };
  }

  const previousTemplate =
    state.past[state.past.length - 1];

  return {
    template: previousTemplate,

    state: {
      past: state.past.slice(0, -1),
      future: [
        currentTemplate,
        ...state.future,
      ],
      entries: state.entries.slice(0, -1),
    },
  };
}

export function redoHistory(
  state: HistoryState,
  currentTemplate: TemplateModel
): {
  state: HistoryState;
  template: TemplateModel | null;
} {
  if (state.future.length === 0) {
    return {
      state,
      template: null,
    };
  }

  const nextTemplate = state.future[0];

  return {
    template: nextTemplate,

    state: {
      past: [
        ...state.past,
        currentTemplate,
      ],
      future: state.future.slice(1),
      entries: state.entries,
    },
  };
}