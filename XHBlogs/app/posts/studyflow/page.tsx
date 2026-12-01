import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowDownToLine, ArrowLeft, ArrowUpRight, BookOpen, FileText } from 'lucide-react';
import { getAllPosts } from '@/lib/content';
import { siteConfig } from '@/siteConfig';
import StudyFlowExamples from './StudyFlowExamples';
import styles from './StudyFlow.module.css';

const project = 'https://github.com/Haibarazzc/studyflow';
const cover = '/images/studyflow-hero.webp';
const clients = [
  { name: 'Codex', folder: '.agents/skills/', command: '$studyflow' },
  { name: 'Claude Code', folder: '.claude/skills/', command: '/studyflow' },
  { name: 'Cursor', folder: '.cursor/skills/', command: '/ 菜单 → studyflow' },
];

export function generateMetadata(): Metadata {
  const post = getAllPosts().find(({ slug }) => slug === 'studyflow');
  const title = post?.title ?? 'StudyFlow';
  const description = post?.description ?? '在 AI 客户端里，按自己的节奏学习。';

  return {
    title: `${title} | ${siteConfig.title}`,
    description,
    alternates: { canonical: '/posts/studyflow' },
    openGraph: { title, description, images: [{ url: cover, width: 1440, height: 960 }] },
    twitter: { card: 'summary_large_image', title, description, images: [cover] },
  };
}

export default function StudyFlowPage() {
  return (
    <div id="studyflow-page" className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.headerInner}`}>
          <a className={styles.brand} href="#studyflow-page" aria-label="StudyFlow，回到页首">
            <span className={styles.brandMark}><BookOpen aria-hidden="true" size={17} strokeWidth={1.8} /></span>
            StudyFlow
          </a>
          <nav className={styles.nav} aria-label="StudyFlow 页面导航">
            <a href="#examples">学习示例</a>
            <a className={styles.recordNav} href="#records">学习记录</a>
            <a className={styles.navInstall} href="#install">安装指南</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="studyflow-heading">
          <div className={styles.heroCopy}>
            <p className={styles.heroLabel}>开源 AI 学习技能</p>
            <h1 id="studyflow-heading">按你的节奏，<br />把知识学明白。</h1>
            <p className={styles.heroIntro}>带着一个问题、一份资料，或一个学习目标开始。StudyFlow 会按你的反馈调整讲解与练习。</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#install">安装 StudyFlow <ArrowDown aria-hidden="true" size={16} /></a>
              <a className={styles.textLink} href={project}>查看 GitHub <ArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <Image src={cover} alt="展开的青绿色玻璃笔记本，页上刻着方格" width={1440} height={960} preload />
          </div>
        </section>

        <section id="examples" className={`${styles.wrap} ${styles.examplesSection}`} aria-labelledby="examples-heading">
          <h2 id="examples-heading">你想学什么？</h2>
          <p className={styles.lede}>切换三个对话示例，看看 StudyFlow 怎样讲清一个概念、规划一条路线，或陪你精读一份资料。</p>
          <StudyFlowExamples />
        </section>

        <section id="records" className={styles.recordSection} aria-labelledby="records-heading">
          <div className={`${styles.wrap} ${styles.recordGrid}`}>
            <div>
              <h2 id="records-heading">下次，<br />从这里接着学。</h2>
              <p className={styles.lede}>让 StudyFlow 把讲过的内容、你做过的练习和下一步整理成一份 Markdown。下次把记录贴到新对话里，就能接着学。</p>
              <a className={styles.textLink} href={`${project}/blob/main/assets/learning-record.md`}>查看记录模板 <ArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
            <figure className={styles.recordVisual} aria-label="学习记录示例">
              <Image src="/images/studyflow-cover.webp" alt="" fill sizes="(max-width: 800px) 100vw, 58vw" />
              <div className={styles.note}>
                <div className={styles.fileName}><FileText aria-hidden="true" size={17} /> learning-record.md</div>
                <pre><code><span>## Python 表格处理</span>{'\n\n'}<span>### 已讲</span>{'\n'}读入 CSV，按类别分组汇总。{'\n\n'}<span>### 已独立完成</span>{'\n'}按类别统计各组的行数。{'\n\n'}<span>### 下一步</span>{'\n'}试着用同一份数据按月份汇总。</code></pre>
              </div>
            </figure>
          </div>
        </section>

        <section id="install" className={`${styles.wrap} ${styles.install}`} aria-labelledby="install-heading">
          <div className={styles.installIntro}>
            <h2 id="install-heading">装进你的 AI 客户端。</h2>
            <p className={styles.lede}>解压后，把完整的 <code>studyflow/</code> 文件夹放入项目的技能目录。核心教学规则采用开放的 Agent Skills 格式，以 MIT 许可证开源。</p>
            <div className={styles.actions}>
              <a className={styles.primary} href={`${project}/releases/download/v1.0.0/studyflow-1.0.0.zip`}>下载 v1.0.0 <ArrowDownToLine aria-hidden="true" size={16} /></a>
              <a className={styles.textLink} href={`${project}/blob/main/README.zh-CN.md#安装`}>完整安装说明 <ArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
          </div>
          <ul className={styles.clientList} aria-label="支持的客户端与项目安装目录">
            {clients.map(({ name, folder, command }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>技能目录 <code>{folder}</code></p>
                <p>调用方式 <code>{command}</code></p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerInner}`}>
          <Link href="/"><ArrowLeft aria-hidden="true" size={15} /> 返回 zzcspace</Link>
          <a href="https://agentskills.io/specification">Agent Skills 规范 <ArrowUpRight aria-hidden="true" size={15} /></a>
        </div>
      </footer>
    </div>
  );
}
