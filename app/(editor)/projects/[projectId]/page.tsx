import { EditorShell } from "@/src/components/editor/editor-shell";

interface EditorPageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export default async function EditorProjectPage({ params }: EditorPageProps) {
  const { projectId } = await params;

  return <EditorShell projectId={projectId} />;
}
