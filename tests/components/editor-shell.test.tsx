import React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EditorShell } from "@/src/components/editor/editor-shell";

beforeEach(() => {
  window.localStorage.clear();
  vi.useRealTimers();
  vi.stubGlobal("URL", {
    createObjectURL: vi.fn(() => "blob:preview"),
    revokeObjectURL: vi.fn()
  });
});

describe("EditorShell", () => {
  it("renders the editor workspace with toolbar, templates, assets, canvas, and inspector", () => {
    render(<EditorShell projectId="sample-polaroid-wall" />);

    expect(screen.getByRole("banner")).toHaveTextContent("春日拍立得墙");
    expect(screen.getByRole("region", { name: "模板面板" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "素材面板" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveTextContent("拼贴画布");
    expect(screen.getByRole("complementary")).toHaveTextContent("属性调节");
  });

  it("updates the active template when a new template is selected", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "切换到模板 复古杂志拼贴" }));

    expect(screen.getByLabelText("当前模板")).toHaveTextContent("复古杂志拼贴");
    expect(screen.getByLabelText("当前坐标")).toHaveTextContent("84, 56");
  });

  it("adds an asset to the canvas and focuses it in the inspector", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "把 春游合照 加入画布" }));

    expect(screen.getByLabelText("当前选中元素")).toHaveTextContent("春游合照");
    expect(screen.getByLabelText("元素计数")).toHaveTextContent("4");
  });

  it("rotates the selected element with quick actions", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "+5°" }));

    expect(screen.getByLabelText("当前旋转角度")).toHaveTextContent("-3°");
  });

  it("updates the selected frame style from the inspector", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "应用边框 黑色相框" }));

    expect(screen.getByLabelText("当前边框样式")).toHaveTextContent("黑色相框");
    expect(screen.getByRole("button", { name: "画布元素 露台咖啡" })).toHaveClass("frame-black-frame");
  });

  it("updates the selected card ratio from the inspector", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "应用卡片比例 1:1" }));

    expect(screen.getByLabelText("当前尺寸")).toHaveTextContent("210 × 210");
    expect(screen.getByLabelText("当前卡片比例")).toHaveTextContent("1:1");
  });

  it("restores the card to the photo-fitted ratio", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "应用卡片比例 1:1" }));
    await user.click(screen.getByRole("button", { name: "应用卡片比例 贴合原图" }));

    expect(screen.getByLabelText("当前尺寸")).toHaveTextContent("210 × 140");
    expect(screen.getByLabelText("当前卡片比例")).toHaveTextContent("贴合原图");
    expect(screen.getByRole("button", { name: "画布元素 露台咖啡" })).toHaveClass("frame-borderless");
  });

  it("updates the selected filter preset from the inspector", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "应用滤镜 冷蓝杂志" }));

    expect(screen.getByLabelText("当前滤镜")).toHaveTextContent("冷蓝杂志");
  });

  it("adds a text element to the canvas and selects it", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "添加文字" }));

    expect(screen.getByLabelText("当前选中元素")).toHaveTextContent("新文字");
    expect(screen.getByLabelText("元素计数")).toHaveTextContent("4");
  });

  it("updates the content of a selected text element", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "添加文字" }));
    await user.clear(screen.getByLabelText("文字内容"));
    await user.type(screen.getByLabelText("文字内容"), "春天请回答");

    expect(screen.getByRole("button", { name: "画布元素 春天请回答" })).toBeInTheDocument();
  });

  it("autosaves the project document after editor changes", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "切换到模板 复古杂志拼贴" }));
    await user.click(screen.getByRole("button", { name: "添加文字" }));
    await user.clear(screen.getByLabelText("文字内容"));
    await user.type(screen.getByLabelText("文字内容"), "已保存文案");

    expect(screen.getByText("保存中...")).toBeInTheDocument();

    await waitFor(() => {
      expect(window.localStorage.getItem("collage-project:sample-polaroid-wall")).not.toBeNull();
      expect(screen.getByText("已保存")).toBeInTheDocument();
    });

    const rawDocument = window.localStorage.getItem("collage-project:sample-polaroid-wall");
    const parsedDocument = JSON.parse(rawDocument ?? "{}");

    expect(parsedDocument.activeTemplateId).toBe("vintage-magazine");
    expect(parsedDocument.elements.at(-1)?.content).toBe("已保存文案");
    expect(Array.isArray(parsedDocument.assets)).toBe(true);
  });

  it("restores a saved project document from localStorage on mount", () => {
    window.localStorage.setItem(
      "collage-project:sample-polaroid-wall",
      JSON.stringify({
        activeTemplateId: "vintage-magazine",
        selectedElementId: "element-text-1",
        assets: [],
        elements: [
          {
            id: "element-1",
            assetId: "asset-2",
            name: "露台咖啡",
            kind: "image",
            content: "露台咖啡",
            x: 56,
            y: 48,
            width: 210,
            height: 280,
            rotation: -8,
            zIndex: 1,
            frame: "经典白拍立得",
            filterPreset: "暖调胶片"
          },
          {
            id: "element-text-1",
            assetId: "text-layer",
            name: "回到现场",
            kind: "text",
            content: "回到现场",
            x: 200,
            y: 140,
            width: 220,
            height: 96,
            rotation: 0,
            zIndex: 2,
            frame: "无边框",
            filterPreset: "无滤镜",
            brightness: 0
          }
        ]
      })
    );

    render(<EditorShell projectId="sample-polaroid-wall" />);

    expect(screen.getByLabelText("当前模板")).toHaveTextContent("复古杂志拼贴");
    expect(screen.getByLabelText("当前选中元素")).toHaveTextContent("回到现场");
    expect(screen.getByRole("button", { name: "画布元素 回到现场" })).toBeInTheDocument();
  });

  it("hydrates missing preview urls when restoring older saved demo assets", () => {
    window.localStorage.setItem(
      "collage-project:sample-polaroid-wall",
      JSON.stringify({
        activeTemplateId: "polaroid-wall",
        selectedElementId: "element-1",
        assets: [
          { id: "asset-1", name: "春游合照", tone: "暖调人像", badge: "新上传" },
          { id: "asset-2", name: "露台咖啡", tone: "复古棕调", badge: "模板推荐" }
        ],
        elements: [
          {
            id: "element-1",
            assetId: "asset-2",
            name: "露台咖啡",
            kind: "image",
            content: "露台咖啡",
            x: 56,
            y: 48,
            width: 210,
            height: 280,
            rotation: -8,
            zIndex: 1,
            frame: "经典白拍立得",
            filterPreset: "暖调胶片",
            brightness: 0
          }
        ]
      })
    );

    const { container } = render(<EditorShell projectId="sample-polaroid-wall" />);
    const preview = container.querySelector(".asset-preview");

    expect(preview).toHaveStyle({
      backgroundImage: 'url("/api/demo-assets/WechatIMG15572.jpg")'
    });
    expect(screen.getByLabelText("图片预览 露台咖啡")).toHaveStyle({
      backgroundImage: 'url("/api/demo-assets/WechatIMG15573.jpg")'
    });
  });

  it("updates image adjustment sliders for the selected image", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.clear(screen.getByLabelText("亮度"));
    await user.type(screen.getByLabelText("亮度"), "18");

    expect(screen.getByLabelText("当前亮度")).toHaveTextContent("18");
  });

  it("adds a decoration element to the canvas and selects it", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "添加胶带装饰" }));

    expect(screen.getByLabelText("当前选中元素")).toHaveTextContent("米白纸胶带");
    expect(screen.getByRole("button", { name: "画布元素 米白纸胶带" })).toBeInTheDocument();
  });

  it("removes the selected element from the canvas", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "删除当前元素" }));

    expect(screen.getByLabelText("元素计数")).toHaveTextContent("2");
    expect(screen.queryByRole("button", { name: "画布元素 露台咖啡" })).not.toBeInTheDocument();
  });

  it("adds a locally uploaded file into the asset list", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    const input = screen.getByLabelText("上传本地图片");
    const file = new File(["demo"], "旅行底片.png", { type: "image/png" });

    await user.upload(input, file);

    expect(screen.getByText("旅行底片")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "把 旅行底片 加入画布" })).toBeInTheDocument();
  });

  it("renders demo asset previews from the local data directory", () => {
    const { container } = render(<EditorShell projectId="sample-polaroid-wall" />);

    const demoAssetCard = screen.getByText("春游合照").closest("article");
    const preview = demoAssetCard?.querySelector(".asset-preview");

    expect(preview).toHaveStyle({
      backgroundImage: 'url("/api/demo-assets/WechatIMG15572.jpg")',
      backgroundSize: "cover"
    });
    expect(container.querySelectorAll(".asset-preview")).toHaveLength(4);
  });

  it("adds a locally uploaded file to the canvas", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    const input = screen.getByLabelText("上传本地图片");
    const file = new File(["demo"], "旅行底片.png", { type: "image/png" });

    await user.upload(input, file);
    await user.click(screen.getByRole("button", { name: "把 旅行底片 加入画布" }));

    expect(screen.getByLabelText("当前选中元素")).toHaveTextContent("旅行底片");
    expect(screen.getByRole("button", { name: "画布元素 旅行底片" })).toBeInTheDocument();
    expect(screen.getByLabelText("元素计数")).toHaveTextContent("4");
  });

  it("renders demo photos on the canvas for image elements", () => {
    render(<EditorShell projectId="sample-polaroid-wall" />);
    const canvas = screen.getByRole("main");

    expect(screen.getByLabelText("图片预览 露台咖啡")).toHaveStyle({
      backgroundImage: 'url("/api/demo-assets/WechatIMG15573.jpg")'
    });
    expect(screen.getByLabelText("图片预览 海边落日")).toHaveStyle({
      backgroundImage: 'url("/api/demo-assets/WechatIMG15575.jpg")'
    });
    expect(within(canvas).queryByText("宽白边")).not.toBeInTheDocument();
    expect(within(canvas).queryByText("花束特写")).not.toBeInTheDocument();
    expect(within(canvas).queryByText("6°")).not.toBeInTheDocument();
  });

  it("moves a selected element by dragging on the canvas", () => {
    render(<EditorShell projectId="sample-polaroid-wall" />);

    const canvasItem = screen.getByRole("button", { name: "画布元素 露台咖啡" });

    fireEvent.mouseDown(canvasItem, { clientX: 40, clientY: 40 });
    fireEvent.mouseMove(window, { clientX: 90, clientY: 100 });
    fireEvent.mouseUp(window);

    expect(screen.getByLabelText("当前坐标")).toHaveTextContent("106, 108");
  });

  it("resizes a selected image element from the resize handle", () => {
    render(<EditorShell projectId="sample-polaroid-wall" />);

    const resizeHandle = screen.getByLabelText("调整大小 露台咖啡");

    fireEvent.mouseDown(resizeHandle, { clientX: 0, clientY: 0 });
    fireEvent.mouseMove(window, { clientX: 40, clientY: 20 });
    fireEvent.mouseUp(window);

    expect(screen.getByLabelText("当前尺寸")).toHaveTextContent("250 × 333");
  });

  it("renders text layers as transparent text and supports text style controls", async () => {
    const user = userEvent.setup();

    render(<EditorShell projectId="sample-polaroid-wall" />);

    await user.click(screen.getByRole("button", { name: "添加文字" }));
    await user.clear(screen.getByLabelText("文字内容"));
    await user.type(screen.getByLabelText("文字内容"), "春天请回答");
    await user.clear(screen.getByLabelText("文字颜色"));
    await user.type(screen.getByLabelText("文字颜色"), "#d14f5c");
    await user.clear(screen.getByLabelText("字号"));
    await user.type(screen.getByLabelText("字号"), "42");

    const textElement = screen.getByRole("button", { name: "画布元素 春天请回答" });

    expect(textElement).toHaveStyle({
      background: "transparent",
      color: "rgb(209, 79, 92)",
      fontSize: "42px"
    });
  });
});
