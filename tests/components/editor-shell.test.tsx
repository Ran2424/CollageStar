import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { EditorShell } from "@/src/components/editor/editor-shell";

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
});
