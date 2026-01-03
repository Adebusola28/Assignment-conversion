import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { basicSetup } from "codemirror";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";

const lightTheme = EditorView.theme(
  {
    "&": { backgroundColor: "#ffffff", color: "#0f172a" },
    ".cm-content": { caretColor: "#111827" },
    ".cm-scroller": {
      fontFamily:
        'ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace',
      lineHeight: "1.6",
    },
    ".cm-gutters": {
      backgroundColor: "#ffffff",
      color: "#64748b",
      border: "none",
    },
    ".cm-activeLine": { backgroundColor: "#f8fafc" },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection": {
      backgroundColor: "#e2e8f0",
    },
  },
  { dark: false }
);

export function createEditor(
  parent: HTMLElement,
  initialDoc: string,
  onDocChange: (value: string) => void
): EditorView {
  const state = EditorState.create({
    doc: initialDoc,
    extensions: [
      basicSetup,
      markdown({ base: markdownLanguage }),
      lightTheme,
      EditorView.updateListener.of((u) => {
        if (u.docChanged) onDocChange(u.state.doc.toString());
      }),
    ],
  });

  return new EditorView({ state, parent });
}

export function syncEditor(view: EditorView, nextDoc: string) {
  const current = view.state.doc.toString();
  if (current !== nextDoc) {
    view.dispatch({ changes: { from: 0, to: current.length, insert: nextDoc } });
  }
}
