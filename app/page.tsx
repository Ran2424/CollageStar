import Link from "next/link";

const cards = [
  {
    title: "模板自动拼贴",
    description: "上传图片后先给出一版像样的排版，再进入精修。"
  },
  {
    title: "编辑器优先",
    description: "滤镜、边框、旋转、图层和文字都围绕拼贴感来设计。"
  },
  {
    title: "可持续编辑",
    description: "项目文档化存储，用户回来时能接着上次继续。"
  }
];

export default function HomePage() {
  return (
    <main className="landing-shell">
      <section className="hero">
        <p className="eyebrow">Collage Studio</p>
        <h1>可编辑的拼贴 Web App</h1>
        <p className="hero-copy">
          桌面优先的拼贴编辑器，先用模板自动排版，再让用户手动微调出真正有手账感和相纸感的成品。
        </p>
        <div className="hero-actions">
          <Link href="/projects" className="primary-link">
            进入项目台
          </Link>
          <Link href="/projects/new" className="secondary-link">
            新建项目
          </Link>
        </div>
      </section>

      <section className="card-grid" aria-label="核心能力预览">
        {cards.map((card) => (
          <article key={card.title} className="feature-card">
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
