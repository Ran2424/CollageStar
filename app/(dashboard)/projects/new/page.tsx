import { NewProjectForm } from "@/src/components/projects/new-project-form";

export default function NewProjectPage() {
  return (
    <main className="landing-shell">
      <section className="hero">
        <p className="eyebrow">New Project</p>
        <h1>新建拼贴项目</h1>
        <p className="hero-copy">
          现在可以直接创建本地项目并跳到编辑器。下一步再把这条链路接到真正的后端持久化。
        </p>
      </section>

      <section aria-label="新建项目表单">
        <NewProjectForm />
      </section>
    </main>
  );
}
