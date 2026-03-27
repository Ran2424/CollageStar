import Link from "next/link";

const starterProjects = [
  {
    id: "sample-polaroid-wall",
    name: "春日拍立得墙",
    updatedAt: "刚刚"
  }
];

export default function ProjectsPage() {
  return (
    <main className="landing-shell">
      <section className="hero">
        <p className="eyebrow">Projects</p>
        <h1>项目台</h1>
        <p className="hero-copy">
          这里会挂项目列表、草稿状态和继续编辑入口。当前先用最小骨架把项目流转和页面路径立起来。
        </p>
        <div className="hero-actions">
          <Link href="/projects/new" className="primary-link">
            新建项目
          </Link>
        </div>
      </section>

      <section className="card-grid" aria-label="项目列表示例">
        {starterProjects.map((project) => (
          <article key={project.id} className="feature-card">
            <h2>{project.name}</h2>
            <p>最近更新：{project.updatedAt}</p>
            <p>下一步会接真实数据库和编辑器入口。</p>
          </article>
        ))}
      </section>
    </main>
  );
}
