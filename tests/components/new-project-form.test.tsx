import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NewProjectForm } from "@/src/components/projects/new-project-form";

const pushMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: pushMock
  })
}));

beforeEach(() => {
  window.localStorage.clear();
  pushMock.mockReset();
  vi.spyOn(crypto, "randomUUID").mockReturnValue("abcd1234-uuid");
});

describe("NewProjectForm", () => {
  it("creates a local project document and redirects to the editor", async () => {
    const user = userEvent.setup();

    render(<NewProjectForm />);

    await user.clear(screen.getByLabelText("项目名称"));
    await user.type(screen.getByLabelText("项目名称"), "秋日海边拼贴");
    await user.selectOptions(screen.getByLabelText("画布比例"), "story");
    await user.selectOptions(screen.getByLabelText("模板方向"), "film-grid");
    await user.click(screen.getByRole("button", { name: "创建并进入编辑器" }));

    expect(pushMock).toHaveBeenCalledWith("/projects/秋日海边拼贴-abcd1234");

    const rawProjects = window.localStorage.getItem("collage-projects");
    const rawDocument = window.localStorage.getItem("collage-project:秋日海边拼贴-abcd1234");

    expect(rawProjects).not.toBeNull();
    expect(rawDocument).not.toBeNull();

    const parsedProjects = JSON.parse(rawProjects ?? "[]");
    const parsedDocument = JSON.parse(rawDocument ?? "{}");

    expect(parsedProjects[0].name).toBe("秋日海边拼贴");
    expect(parsedProjects[0].canvasPreset).toBe("story");
    expect(parsedProjects[0].templateId).toBe("film-grid");
    expect(parsedDocument.activeTemplateId).toBe("film-grid");
    expect(parsedDocument.elements).toEqual([]);
  });
});
