export type TemplateId =
  | "polaroid-wall"
  | "vintage-magazine"
  | "scrapbook-scatter"
  | "film-grid";

export interface EditorTemplate {
  id: TemplateId;
  name: string;
  mood: string;
  description: string;
  accent: string;
}

export interface EditorAsset {
  id: string;
  name: string;
  tone: string;
  badge: string;
  previewUrl?: string;
}

export interface CanvasElement {
  id: string;
  assetId: string;
  name: string;
  kind: "image" | "text" | "decoration";
  content: string;
  rotation: number;
  zIndex: number;
  frame: string;
  filterPreset: string;
  brightness: number;
}

export const editorTemplates: EditorTemplate[] = [
  {
    id: "polaroid-wall",
    name: "经典拍立得墙",
    mood: "松弛、留白、偏生活碎片",
    description: "适合人物照片和日常碎片，底边更厚，带轻微阴影。",
    accent: "#c76445"
  },
  {
    id: "vintage-magazine",
    name: "复古杂志拼贴",
    mood: "报刊感、标题感、画面更满",
    description: "适合海报式拼贴，整体更密集，适合叠加标题和装饰。",
    accent: "#7a4e34"
  },
  {
    id: "scrapbook-scatter",
    name: "手账散贴",
    mood: "手写、错落、轻松手工感",
    description: "适合自由旋转和贴纸风元素，更有拼贴手作味道。",
    accent: "#a86457"
  },
  {
    id: "film-grid",
    name: "胶片网格",
    mood: "规整、轻复古、胶片感",
    description: "更克制的网格排版，适合做社媒首图或系列图。",
    accent: "#384b58"
  }
];

export const editorAssets: EditorAsset[] = [
  { id: "asset-1", name: "春游合照", tone: "暖调人像", badge: "新上传" },
  { id: "asset-2", name: "露台咖啡", tone: "复古棕调", badge: "模板推荐" },
  { id: "asset-3", name: "花束特写", tone: "柔和高光", badge: "高频使用" },
  { id: "asset-4", name: "海边落日", tone: "清冷蓝调", badge: "适合封面" }
];

export const initialCanvasElements: CanvasElement[] = [
  {
    id: "element-1",
    assetId: "asset-2",
    name: "露台咖啡",
    kind: "image",
    content: "露台咖啡",
    rotation: -8,
    zIndex: 1,
    frame: "经典白拍立得",
    filterPreset: "暖调胶片",
    brightness: 0
  },
  {
    id: "element-2",
    assetId: "asset-3",
    name: "花束特写",
    kind: "image",
    content: "花束特写",
    rotation: 6,
    zIndex: 2,
    frame: "宽白边",
    filterPreset: "柔和褪色",
    brightness: 6
  },
  {
    id: "element-3",
    assetId: "asset-4",
    name: "海边落日",
    kind: "image",
    content: "海边落日",
    rotation: -3,
    zIndex: 3,
    frame: "黑色相框",
    filterPreset: "冷蓝杂志",
    brightness: -4
  }
];

export const editorProject = {
  id: "sample-polaroid-wall",
  name: "春日拍立得墙",
  status: "自动保存开启",
  canvasLabel: "4:5 社媒竖版"
};
