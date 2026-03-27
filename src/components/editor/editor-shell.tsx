"use client";

import { useEffect, useRef, useState } from "react";
import { AssetSidebar } from "@/src/components/editor/asset-sidebar";
import { CanvasStage } from "@/src/components/editor/canvas-stage";
import { InspectorPanel } from "@/src/components/editor/inspector-panel";
import { TemplatePicker } from "@/src/components/editor/template-picker";
import { Toolbar } from "@/src/components/editor/toolbar";
import {
  createEditorProjectDocument,
  getProjectStorageKey,
  parseEditorProjectDocument
} from "@/src/lib/editor/project-document";
import {
  editorAssets,
  editorProject,
  editorTemplates,
  initialCanvasElements,
  type CanvasElement,
  type TemplateId
} from "@/src/lib/editor/demo-editor-data";

interface EditorShellProps {
  projectId: string;
}

function clampRotation(rotation: number) {
  if (rotation > 15) {
    return 15;
  }

  if (rotation < -15) {
    return -15;
  }

  return rotation;
}

export function EditorShell({ projectId }: EditorShellProps) {
  const [activeTemplateId, setActiveTemplateId] = useState<TemplateId>("polaroid-wall");
  const [elements, setElements] = useState<CanvasElement[]>(initialCanvasElements);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(initialCanvasElements[0]?.id ?? null);
  const [saveStatus, setSaveStatus] = useState("本地草稿");
  const hasRestoredDocument = useRef(false);
  const activeTemplate = editorTemplates.find((template) => template.id === activeTemplateId) ?? editorTemplates[0];
  const selectedElement = elements.find((element) => element.id === selectedElementId);

  useEffect(() => {
    const savedDocument = parseEditorProjectDocument(window.localStorage.getItem(getProjectStorageKey(projectId)));

    if (savedDocument) {
      setActiveTemplateId(savedDocument.activeTemplateId);
      setElements(savedDocument.elements);
      setSelectedElementId(savedDocument.selectedElementId ?? savedDocument.elements[0]?.id ?? null);
      setSaveStatus("已恢复草稿");
    }

    hasRestoredDocument.current = true;
  }, [projectId]);

  useEffect(() => {
    if (!hasRestoredDocument.current) {
      return;
    }

    setSaveStatus("保存中...");

    const timeoutId = window.setTimeout(() => {
      const document = createEditorProjectDocument(activeTemplateId, selectedElementId, elements);
      window.localStorage.setItem(getProjectStorageKey(projectId), JSON.stringify(document));
      setSaveStatus("已保存");
    }, 400);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [activeTemplateId, elements, projectId, selectedElementId]);

  const updateSelectedElement = (updater: (element: CanvasElement) => CanvasElement) => {
    setElements((currentElements) =>
      currentElements.map((element) => {
        if (element.id !== selectedElementId) {
          return element;
        }

        return updater(element);
      })
    );
  };

  const handleAddAsset = (assetId: string) => {
    const asset = editorAssets.find((entry) => entry.id === assetId);

    if (!asset) {
      return;
    }

    const elementId = `element-${crypto.randomUUID()}`;
    const nextElement: CanvasElement = {
      id: elementId,
      assetId: asset.id,
      name: asset.name,
      kind: "image",
      content: asset.name,
      rotation: 4,
      zIndex: elements.length + 1,
      frame: activeTemplateId === "vintage-magazine" ? "黑色相框" : "经典白拍立得",
      filterPreset: activeTemplateId === "film-grid" ? "冷蓝杂志" : "暖调胶片"
    };

    setElements((currentElements) => [...currentElements, nextElement]);
    setSelectedElementId(elementId);
  };

  const handleAddText = () => {
    const elementId = `element-${crypto.randomUUID()}`;
    const nextElement: CanvasElement = {
      id: elementId,
      assetId: "text-layer",
      name: "新文字",
      kind: "text",
      content: "新文字",
      rotation: -2,
      zIndex: elements.length + 1,
      frame: "无边框",
      filterPreset: "无滤镜"
    };

    setElements((currentElements) => [...currentElements, nextElement]);
    setSelectedElementId(elementId);
  };

  const handleBringForward = () => {
    updateSelectedElement((element) => ({
      ...element,
      zIndex: element.zIndex + 1
    }));
  };

  const handleSendBackward = () => {
    updateSelectedElement((element) => ({
      ...element,
      zIndex: Math.max(1, element.zIndex - 1)
    }));
  };

  const handleRotate = (offset: number) => {
    updateSelectedElement((element) => ({
      ...element,
      rotation: clampRotation(element.rotation + offset)
    }));
  };

  const handleApplyFrame = (frame: string) => {
    updateSelectedElement((element) => ({
      ...element,
      frame
    }));
  };

  const handleApplyFilter = (filterPreset: string) => {
    updateSelectedElement((element) => ({
      ...element,
      filterPreset
    }));
  };

  const handleTextChange = (content: string) => {
    updateSelectedElement((element) => ({
      ...element,
      name: content || "新文字",
      content
    }));
  };

  return (
    <div className="editor-page">
      <Toolbar
        projectName={projectId === editorProject.id ? editorProject.name : "拼贴编辑器"}
        canvasLabel={editorProject.canvasLabel}
        saveStatus={saveStatus}
        onAddText={handleAddText}
      />
      <div className="editor-layout">
        <div className="editor-left-column">
          <TemplatePicker
            templates={editorTemplates}
            activeTemplateId={activeTemplateId}
            onSelect={setActiveTemplateId}
          />
          <AssetSidebar assets={editorAssets} onAddAsset={handleAddAsset} />
        </div>
        <CanvasStage
          template={activeTemplate}
          elements={elements}
          selectedElementId={selectedElementId}
          onSelectElement={setSelectedElementId}
        />
        <InspectorPanel
          template={activeTemplate}
          selectedElement={selectedElement}
          onRotateLeft={() => handleRotate(-5)}
          onRotateRight={() => handleRotate(5)}
          onBringForward={handleBringForward}
          onSendBackward={handleSendBackward}
          onApplyFrame={handleApplyFrame}
          onApplyFilter={handleApplyFilter}
          onTextChange={handleTextChange}
        />
      </div>
    </div>
  );
}
