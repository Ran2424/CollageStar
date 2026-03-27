interface EditorPageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export default async function EditorProjectPage({ params }: EditorPageProps) {
  const { projectId } = await params;

  return (
    <main className="landing-shell">
      <section className="hero">
        <p className="eyebrow">Editor</p>
        <h1>项目编辑器骨架</h1>
        <p className="hero-copy">
          当前项目 ID：{projectId}。下一步这里会切换成三栏编辑器：左侧素材，中间画布，右侧属性面板。
        </p>
      </section>
    </main>
  );
}
