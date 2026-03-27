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
import { findStoredProject } from "@/src/lib/projects/local-projects";
import {
  applyTemplateLayout,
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
  const [assets, setAssets] = useState(editorAssets);
  const [projectName, setProjectName] = useState(projectId === editorProject.id ? editorProject.name : "拼贴编辑器");
  const [canvasLabel, setCanvasLabel] = useState(editorProject.canvasLabel);
  const [activeTemplateId, setActiveTemplateId] = useState<TemplateId>("polaroid-wall");
  const [elements, setElements] = useState<CanvasElement[]>(initialCanvasElements);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(initialCanvasElements[0]?.id ?? null);
  const [saveStatus, setSaveStatus] = useState("本地草稿");
  const hasRestoredDocument = useRef(false);
  const activeTemplate = editorTemplates.find((template) => template.id === activeTemplateId) ?? editorTemplates[0];
  const selectedElement = elements.find((element) => element.id === selectedElementId);

  useEffect(() => {
    const storedProject = findStoredProject(projectId);
    const savedDocument = parseEditorProjectDocument(window.localStorage.getItem(getProjectStorageKey(projectId)));

    if (storedProject) {
      setProjectName(storedProject.name);
      setCanvasLabel(
        storedProject.canvasPreset === "square"
          ? "1:1 方图"
          : storedProject.canvasPreset === "story"
            ? "9:16 竖屏"
            : "4:5 社媒竖版"
      );
    }

    if (savedDocument) {
      setActiveTemplateId(savedDocument.activeTemplateId);
      setElements(savedDocument.elements);
      setAssets(savedDocument.assets.length > 0 ? savedDocument.assets : editorAssets);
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
      const document = createEditorProjectDocument(activeTemplateId, selectedElementId, elements, assets);
      window.localStorage.setItem(getProjectStorageKey(projectId), JSON.stringify(document));
      setSaveStatus("已保存");
    }, 400);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [activeTemplateId, assets, elements, projectId, selectedElementId]);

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

  const updateElementById = (elementId: string, updater: (element: CanvasElement) => CanvasElement) => {
    setElements((currentElements) =>
      currentElements.map((element) => (element.id === elementId ? updater(element) : element))
    );
  };

  const handleAddAsset = (assetId: string) => {
    const asset = assets.find((entry) => entry.id === assetId);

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
      x: 112,
      y: 120,
      width: 210,
      height: 280,
      rotation: 4,
      zIndex: elements.length + 1,
      frame: activeTemplateId === "vintage-magazine" ? "黑色相框" : "经典白拍立得",
      filterPreset: activeTemplateId === "film-grid" ? "冷蓝杂志" : "暖调胶片",
      brightness: 0,
      aspectRatio: 210 / 280,
      cardRatioMode: "fit-photo",
      cardRatioLabel: "贴合原图",
      textColor: "#2d241d",
      fontSize: 28,
      fontFamily: "\"Avenir Next\", \"PingFang SC\", sans-serif"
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
      x: 116,
      y: 120,
      width: 220,
      height: 96,
      rotation: -2,
      zIndex: elements.length + 1,
      frame: "无边框",
      filterPreset: "无滤镜",
      brightness: 0,
      aspectRatio: 220 / 96,
      cardRatioMode: "fit-photo",
      cardRatioLabel: "贴合原图",
      textColor: "#2d241d",
      fontSize: 36,
      fontFamily: "\"Avenir Next\", \"PingFang SC\", sans-serif"
    };

    setElements((currentElements) => [...currentElements, nextElement]);
    setSelectedElementId(elementId);
  };

  const handleAddDecoration = () => {
    const elementId = `element-${crypto.randomUUID()}`;
    const nextElement: CanvasElement = {
      id: elementId,
      assetId: "decoration-tape",
      name: "米白纸胶带",
      kind: "decoration",
      content: "米白纸胶带",
      x: 242,
      y: 80,
      width: 180,
      height: 72,
      rotation: -6,
      zIndex: elements.length + 1,
      frame: "装饰层",
      filterPreset: "无滤镜",
      brightness: 0,
      aspectRatio: 180 / 72,
      cardRatioMode: "fit-photo",
      cardRatioLabel: "贴合原图",
      textColor: "#2d241d",
      fontSize: 28,
      fontFamily: "\"Avenir Next\", \"PingFang SC\", sans-serif"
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

  const handleBrightnessChange = (brightness: number) => {
    updateSelectedElement((element) => ({
      ...element,
      brightness
    }));
  };

  const handleApplyCardRatio = (aspectRatio: number | null) => {
    updateSelectedElement((element) => ({
      ...element,
      aspectRatio: aspectRatio ?? initialCanvasElements.find((entry) => entry.assetId === element.assetId)?.aspectRatio ?? element.aspectRatio,
      cardRatioMode: aspectRatio === null ? "fit-photo" : "preset",
      cardRatioLabel:
        aspectRatio === null
          ? "贴合原图"
          : aspectRatio === 1
            ? "1:1"
            : aspectRatio === 3 / 4
              ? "3:4"
              : aspectRatio === 4 / 5
                ? "4:5"
                : "16:9",
      height: Math.max(
        120,
        Math.round(
          element.width /
            (aspectRatio ??
              initialCanvasElements.find((entry) => entry.assetId === element.assetId)?.aspectRatio ??
              element.aspectRatio)
        )
      )
    }));
  };

  const handleTextColorChange = (textColor: string) => {
    updateSelectedElement((element) => ({
      ...element,
      textColor
    }));
  };

  const handleFontSizeChange = (fontSize: number) => {
    updateSelectedElement((element) => ({
      ...element,
      fontSize
    }));
  };

  const handleFontFamilyChange = (fontFamily: string) => {
    updateSelectedElement((element) => ({
      ...element,
      fontFamily
    }));
  };

  const handleDeleteSelected = () => {
    if (!selectedElementId) {
      return;
    }

    setElements((currentElements) => {
      const nextElements = currentElements.filter((element) => element.id !== selectedElementId);
      setSelectedElementId(nextElements[0]?.id ?? null);
      return nextElements;
    });
  };

  const handleUploadFiles = (files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }

    const nextAssets = Array.from(files).map((file) => ({
      id: `asset-${crypto.randomUUID()}`,
      name: file.name.replace(/\.[^.]+$/, ""),
      tone: "用户素材",
      badge: "本地上传",
      previewUrl: URL.createObjectURL(file)
    }));

    setAssets((currentAssets) => [...nextAssets, ...currentAssets]);
  };

  const handleTransformElement = (
    elementId: string,
    nextValues: Partial<Pick<CanvasElement, "x" | "y" | "width" | "height">>
  ) => {
    updateElementById(elementId, (element) => ({
      ...element,
      ...nextValues
    }));
    setSelectedElementId(elementId);
  };

  const handleSelectTemplate = (templateId: TemplateId) => {
    setActiveTemplateId(templateId);
    setElements((currentElements) => applyTemplateLayout(templateId, currentElements));
  };

  return (
    <div className="editor-page">
      <Toolbar
        projectName={projectName}
        canvasLabel={canvasLabel}
        saveStatus={saveStatus}
        onAddText={handleAddText}
        onAddDecoration={handleAddDecoration}
      />
      <div className="editor-layout">
        <div className="editor-left-column">
          <TemplatePicker
            templates={editorTemplates}
            activeTemplateId={activeTemplateId}
            onSelect={handleSelectTemplate}
          />
          <AssetSidebar assets={assets} onAddAsset={handleAddAsset} onUploadFiles={handleUploadFiles} />
        </div>
        <CanvasStage
          template={activeTemplate}
          assets={assets}
          elements={elements}
          selectedElementId={selectedElementId}
          onSelectElement={setSelectedElementId}
          onTransformElement={handleTransformElement}
        />
        <InspectorPanel
          template={activeTemplate}
          selectedElement={selectedElement}
          onRotateLeft={() => handleRotate(-5)}
          onRotateRight={() => handleRotate(5)}
          onBringForward={handleBringForward}
          onSendBackward={handleSendBackward}
          onApplyFrame={handleApplyFrame}
          onApplyCardRatio={handleApplyCardRatio}
          onApplyFilter={handleApplyFilter}
          onTextChange={handleTextChange}
          onTextColorChange={handleTextColorChange}
          onFontSizeChange={handleFontSizeChange}
          onFontFamilyChange={handleFontFamilyChange}
          onBrightnessChange={handleBrightnessChange}
          onDeleteSelected={handleDeleteSelected}
        />
      </div>
    </div>
  );
}
