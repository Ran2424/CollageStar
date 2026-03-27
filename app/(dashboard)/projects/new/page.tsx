const canvasPresets = [
  { id: "square", label: "1:1 方图", size: "1080 × 1080" },
  { id: "portrait", label: "4:5 竖版", size: "1080 × 1350" },
  { id: "story", label: "9:16 竖屏", size: "1080 × 1920" }
];

const templates = [
  "经典拍立得墙",
  "复古杂志拼贴",
  "手账散贴",
  "胶片网格"
];

export default function NewProjectPage() {
  return (
    <main className="landing-shell">
      <section className="hero">
        <p className="eyebrow">New Project</p>
        <h1>新建拼贴项目</h1>
        <p className="hero-copy">
          这里先把项目创建表单的结构占出来。后续会接入真实提交、默认文档创建和跳转到编辑器。
        </p>
      </section>

      <section className="card-grid" aria-label="新建项目选项">
        <article className="feature-card">
          <h2>画布比例</h2>
          <p>{canvasPresets.map((preset) => `${preset.label} · ${preset.size}`).join(" / ")}</p>
        </article>
        <article className="feature-card">
          <h2>模板方向</h2>
          <p>{templates.join(" / ")}</p>
        </article>
        <article className="feature-card">
          <h2>后续实现</h2>
          <p>接 API 后会在这里创建项目、初始化文档，然后进入编辑器。</p>
        </article>
      </section>
    </main>
  );
}
