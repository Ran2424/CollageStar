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
  aspectRatio?: number;
}

export interface CanvasElement {
  id: string;
  assetId: string;
  name: string;
  kind: "image" | "text" | "decoration";
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  frame: string;
  filterPreset: string;
  brightness: number;
  aspectRatio: number;
  cardRatioMode: "fit-photo" | "preset";
  cardRatioLabel: string;
  textColor: string;
  fontSize: number;
  fontFamily: string;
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

export function getDemoAssetUrl(fileName: string) {
  return `/api/demo-assets/${fileName}`;
}

export const editorAssets: EditorAsset[] = [
  {
    id: "asset-1",
    name: "春游合照",
    tone: "暖调人像",
    badge: "新上传",
    previewUrl: getDemoAssetUrl("WechatIMG15572.jpg"),
    aspectRatio: 1280 / 2553
  },
  {
    id: "asset-2",
    name: "露台咖啡",
    tone: "复古棕调",
    badge: "模板推荐",
    previewUrl: getDemoAssetUrl("WechatIMG15573.jpg"),
    aspectRatio: 1440 / 960
  },
  {
    id: "asset-3",
    name: "花束特写",
    tone: "柔和高光",
    badge: "高频使用",
    previewUrl: getDemoAssetUrl("WechatIMG15574.jpg"),
    aspectRatio: 1440 / 960
  },
  {
    id: "asset-4",
    name: "海边落日",
    tone: "清冷蓝调",
    badge: "适合封面",
    previewUrl: getDemoAssetUrl("WechatIMG15575.jpg"),
    aspectRatio: 1256 / 1882
  }
];

export const initialCanvasElements: CanvasElement[] = [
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
    brightness: 0,
    aspectRatio: 210 / 280,
    cardRatioMode: "fit-photo",
    cardRatioLabel: "贴合原图",
    textColor: "#2d241d",
    fontSize: 28,
    fontFamily: "\"Avenir Next\", \"PingFang SC\", sans-serif"
  },
  {
    id: "element-2",
    assetId: "asset-3",
    name: "花束特写",
    kind: "image",
    content: "花束特写",
    x: 280,
    y: 112,
    width: 190,
    height: 248,
    rotation: 6,
    zIndex: 2,
    frame: "宽白边",
    filterPreset: "柔和褪色",
    brightness: 6,
    aspectRatio: 190 / 248,
    cardRatioMode: "fit-photo",
    cardRatioLabel: "贴合原图",
    textColor: "#2d241d",
    fontSize: 28,
    fontFamily: "\"Avenir Next\", \"PingFang SC\", sans-serif"
  },
  {
    id: "element-3",
    assetId: "asset-4",
    name: "海边落日",
    kind: "image",
    content: "海边落日",
    x: 140,
    y: 390,
    width: 238,
    height: 188,
    rotation: -3,
    zIndex: 3,
    frame: "黑色相框",
    filterPreset: "冷蓝杂志",
    brightness: -4,
    aspectRatio: 238 / 188,
    cardRatioMode: "fit-photo",
    cardRatioLabel: "贴合原图",
    textColor: "#fffaf5",
    fontSize: 28,
    fontFamily: "\"Avenir Next\", \"PingFang SC\", sans-serif"
  }
];

export const editorProject = {
  id: "sample-polaroid-wall",
  name: "春日拍立得墙",
  status: "自动保存开启",
  canvasLabel: "4:5 社媒竖版"
};

const templateImageLayouts: Record<
  TemplateId,
  Array<{
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    frame: string;
  }>
> = {
  "polaroid-wall": [
    { x: 56, y: 48, width: 210, height: 280, rotation: -8, frame: "经典白拍立得" },
    { x: 280, y: 112, width: 190, height: 248, rotation: 6, frame: "宽白边" },
    { x: 140, y: 390, width: 238, height: 188, rotation: -3, frame: "黑色相框" }
  ],
  "vintage-magazine": [
    { x: 84, y: 56, width: 210, height: 280, rotation: -2, frame: "黑色相框" },
    { x: 320, y: 64, width: 146, height: 216, rotation: 2, frame: "宽白边" },
    { x: 168, y: 342, width: 264, height: 220, rotation: -1, frame: "经典白拍立得" }
  ],
  "scrapbook-scatter": [
    { x: 68, y: 72, width: 206, height: 270, rotation: -10, frame: "经典白拍立得" },
    { x: 290, y: 182, width: 178, height: 228, rotation: 8, frame: "宽白边" },
    { x: 136, y: 388, width: 250, height: 192, rotation: -4, frame: "黑色相框" }
  ],
  "film-grid": [
    { x: 70, y: 72, width: 184, height: 230, rotation: 0, frame: "黑色相框" },
    { x: 272, y: 72, width: 184, height: 230, rotation: 0, frame: "黑色相框" },
    { x: 170, y: 332, width: 184, height: 230, rotation: 0, frame: "黑色相框" }
  ]
};

export function applyTemplateLayout(templateId: TemplateId, elements: CanvasElement[]): CanvasElement[] {
  const imageLayout = templateImageLayouts[templateId];
  let imageIndex = 0;

  return elements.map((element) => {
    if (element.kind !== "image") {
      return element;
    }

    const layout = imageLayout[Math.min(imageIndex, imageLayout.length - 1)];
    imageIndex += 1;

    return {
      ...element,
      x: layout.x,
      y: layout.y,
      width: layout.width,
      height: layout.height,
      rotation: layout.rotation,
      frame: layout.frame,
      aspectRatio: layout.width / layout.height,
      cardRatioMode: "fit-photo" as const,
      cardRatioLabel: "贴合原图"
    };
  });
}
