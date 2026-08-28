import EditorShell from "@/components/editor/EditorShell";
import { initialTemplate } from "@/lib/model";

export default function EditorPage() {
  return (
    <EditorShell initialTemplate={initialTemplate} />
  );
}