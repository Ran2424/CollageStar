"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { TemplateId } from "@/src/lib/editor/demo-editor-data";
import { createEditorProjectDocument, getProjectStorageKey } from "@/src/lib/editor/project-document";
import { createProjectId, upsertStoredProject } from "@/src/lib/projects/local-projects";

const canvasPresets = [
  { id: "square", label: "1:1 方图", size: "1080 × 1080" },
  { id: "portrait", label: "4:5 竖版", size: "1080 × 1350" },
  { id: "story", label: "9:16 竖屏", size: "1080 × 1920" }
];

const templates: Array<{ id: TemplateId; name: string }> = [
  { id: "polaroid-wall", name: "经典拍立得墙" },
  { id: "vintage-magazine", name: "复古杂志拼贴" },
  { id: "scrapbook-scatter", name: "手账散贴" },
  { id: "film-grid", name: "胶片网格" }
];

export function NewProjectForm() {
  const router = useRouter();
  const [projectName, setProjectName] = useState("我的新拼贴");
  const [canvasPreset, setCanvasPreset] = useState("portrait");
  const [templateId, setTemplateId] = useState<TemplateId>("polaroid-wall");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const id = createProjectId(projectName);
    const updatedAt = new Date().toISOString();

    upsertStoredProject({
      id,
      name: projectName.trim() || "我的新拼贴",
      canvasPreset,
      templateId,
      updatedAt
    });

    const initialDocument = createEditorProjectDocument(templateId, null, [], []);
    window.localStorage.setItem(getProjectStorageKey(id), JSON.stringify(initialDocument));
    router.push(`/projects/${id}`);
  };

  return (
    <form className="project-form-card" onSubmit={handleSubmit}>
      <div className="project-form-grid">
        <label className="form-field">
          <span>项目名称</span>
          <input
            className="text-input"
            aria-label="项目名称"
            value={projectName}
            onChange={(event) => setProjectName(event.target.value)}
          />
        </label>

        <label className="form-field">
          <span>画布比例</span>
          <select
            className="text-input"
            aria-label="画布比例"
            value={canvasPreset}
            onChange={(event) => setCanvasPreset(event.target.value)}
          >
            {canvasPresets.map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label} · {preset.size}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span>模板方向</span>
          <select
            className="text-input"
            aria-label="模板方向"
            value={templateId}
            onChange={(event) => setTemplateId(event.target.value as TemplateId)}
          >
            {templates.map((template) => (
              <option key={template.id} value={template.id}>
                {template.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button type="submit" className="primary-pill">
        创建并进入编辑器
      </button>
    </form>
  );
}
