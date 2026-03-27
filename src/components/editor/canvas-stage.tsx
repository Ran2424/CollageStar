"use client";

import { useEffect, useRef } from "react";
import type { CanvasElement, EditorAsset, EditorTemplate } from "@/src/lib/editor/demo-editor-data";

interface CanvasStageProps {
  template: EditorTemplate;
  assets: EditorAsset[];
  elements: CanvasElement[];
  selectedElementId: string | null;
  onSelectElement: (elementId: string) => void;
  onTransformElement: (
    elementId: string,
    nextValues: Partial<Pick<CanvasElement, "x" | "y" | "width" | "height">>
  ) => void;
}

type DragInteraction =
  | {
      mode: "move";
      elementId: string;
      startX: number;
      startY: number;
      originX: number;
      originY: number;
    }
  | {
      mode: "resize";
      elementId: string;
      startX: number;
      startY: number;
      originWidth: number;
      originHeight: number;
      aspectRatio: number;
      lockAspectRatio: boolean;
    };

function getFrameClassName(frame: string) {
  if (frame === "黑色相框") {
    return "frame-black-frame";
  }

  if (frame === "宽白边") {
    return "frame-wide-white";
  }

  if (frame === "经典白拍立得") {
    return "frame-polaroid";
  }

  if (frame === "无边框") {
    return "frame-borderless";
  }

  return "frame-generic";
}

export function CanvasStage({
  template,
  assets,
  elements,
  selectedElementId,
  onSelectElement,
  onTransformElement
}: CanvasStageProps) {
  const orderedElements = [...elements].sort((left, right) => left.zIndex - right.zIndex);
  const interactionRef = useRef<DragInteraction | null>(null);
  const assetById = new Map(assets.map((asset) => [asset.id, asset]));

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const interaction = interactionRef.current;

      if (!interaction) {
        return;
      }

      if (interaction.mode === "move") {
        onTransformElement(interaction.elementId, {
          x: Math.max(12, interaction.originX + (event.clientX - interaction.startX)),
          y: Math.max(12, interaction.originY + (event.clientY - interaction.startY))
        });
        return;
      }

      if (interaction.lockAspectRatio) {
        const nextWidth = Math.max(120, interaction.originWidth + (event.clientX - interaction.startX));

        onTransformElement(interaction.elementId, {
          width: nextWidth,
          height: Math.max(120, Math.round(nextWidth / interaction.aspectRatio))
        });
        return;
      }

      onTransformElement(interaction.elementId, {
        width: Math.max(120, interaction.originWidth + (event.clientX - interaction.startX)),
        height: Math.max(120, interaction.originHeight + (event.clientY - interaction.startY))
      });
    };

    const handleMouseUp = () => {
      interactionRef.current = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [onTransformElement]);

  return (
    <main className="editor-canvas-shell">
      <div className="canvas-toolbar-row">
        <div>
          <p className="panel-kicker">Canvas</p>
          <h2>拼贴画布</h2>
        </div>
        <div className="canvas-meta">
          <span aria-label="当前模板">{template.name}</span>
          <span aria-label="元素计数">{orderedElements.length}</span>
        </div>
      </div>
      <div className="editor-canvas" data-template={template.id}>
        {orderedElements.map((element) => {
          const active = element.id === selectedElementId;
          const frameClassName = getFrameClassName(element.frame);
          const asset = assetById.get(element.assetId);
          const photoPreviewStyle =
            element.kind === "image" && asset?.previewUrl
              ? { backgroundImage: `url(${asset.previewUrl})` }
              : undefined;
          const className =
            element.kind === "image"
              ? active
                ? `canvas-item active canvas-item-${element.kind} ${frameClassName} ${
                    element.cardRatioMode === "fit-photo" ? "canvas-item-fit-photo" : ""
                  }`
                : `canvas-item canvas-item-${element.kind} ${frameClassName} ${
                    element.cardRatioMode === "fit-photo" ? "canvas-item-fit-photo" : ""
                  }`
              : active
                ? `canvas-item active canvas-item-${element.kind}`
                : `canvas-item canvas-item-${element.kind}`;
          const elementStyle = {
            left: `${element.x}px`,
            top: `${element.y}px`,
            width: `${element.width}px`,
            height: `${element.height}px`,
            transform: `rotate(${element.rotation}deg)`,
            filter: element.kind === "image" ? `brightness(${100 + element.brightness}%)` : undefined,
            color: element.kind === "text" ? element.textColor : undefined,
            fontSize: element.kind === "text" ? `${element.fontSize}px` : undefined,
            fontFamily: element.kind === "text" ? element.fontFamily : undefined,
            background: element.kind === "text" ? "transparent" : undefined,
            boxShadow: element.kind === "text" ? "none" : undefined,
            border: element.kind === "text" ? "none" : undefined
          } as const;

          return (
            <div
              key={element.id}
              role="button"
              tabIndex={0}
              className={className}
              style={elementStyle}
              onMouseDown={(event) => {
                interactionRef.current = {
                  mode: "move",
                  elementId: element.id,
                  startX: event.clientX,
                  startY: event.clientY,
                  originX: element.x,
                  originY: element.y
                };
                onSelectElement(element.id);
              }}
              aria-pressed={active}
              aria-label={`画布元素 ${element.content}`}
            >
              {element.kind === "image" ? (
                <div
                  className="canvas-photo"
                  aria-label={`图片预览 ${element.content}`}
                  style={photoPreviewStyle}
                />
              ) : null}
              {element.kind === "text" ? <span className="canvas-text-content">{element.content}</span> : null}
              {element.kind === "decoration" ? <span className="canvas-decoration-label">{element.content}</span> : null}
              <button
                type="button"
                className="resize-handle"
                aria-label={`调整大小 ${element.content}`}
                onMouseDown={(event) => {
                  event.stopPropagation();
                  interactionRef.current = {
                    mode: "resize",
                    elementId: element.id,
                    startX: event.clientX,
                    startY: event.clientY,
                    originWidth: element.width,
                    originHeight: element.height,
                    aspectRatio: element.aspectRatio,
                    lockAspectRatio: element.kind === "image"
                  };
                }}
              />
            </div>
          );
        })}
      </div>
    </main>
  );
}
