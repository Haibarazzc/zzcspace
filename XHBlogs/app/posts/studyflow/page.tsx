import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowDownToLine, ArrowLeft, ArrowUpRight, BookOpen, FileText } from 'lucide-react';
import { getAllPosts } from '@/lib/content';
import { siteConfig } from '@/siteConfig';
import StudyFlowExamples from './StudyFlowExamples';
import StudyFlowMotion from './StudyFlowMotion';
import { LearningApproach, ReadingStory, StudyFlowFaq, StudyFlowUnderTheHood } from './StudyFlowStory';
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
    <div id="studyflow-page" className={styles.page} data-standalone-page>
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.headerInner}`}>
          <a className={styles.brand} href="#studyflow-page" aria-label="StudyFlow，回到页首">
            <span className={styles.brandMark}><BookOpen aria-hidden="true" size={17} strokeWidth={1.8} /></span>
            StudyFlow
          </a>
          <nav className={styles.nav} aria-label="StudyFlow 页面导航">
            <a href="#examples">学习示例</a>
            <a className={styles.recordNav} href="#close-reading">精读拆解</a>
            <a className={styles.recordNav} href="#records">学习记录</a>
            <a className={styles.navInstall} href="#install">安装指南</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="studyflow-heading">
          <div className={styles.heroCopy}>
            <p className={styles.heroLabel}>开源 AI 学习技能</p>
            <h1 id="studyflow-heading"><span>按你的节奏，</span><span>把知识学明白。</span></h1>
            <p className={styles.heroIntro}>带着一个问题、一份资料，或一个学习目标开始。StudyFlow 会按你的反馈调整讲解与练习。</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#install">安装 StudyFlow <ArrowDown aria-hidden="true" size={16} /></a>
              <a className={styles.textLink} href={project}>查看 GitHub <ArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroPhotoLayer}>
              <Image src={cover} alt="展开的青绿色玻璃笔记本，页上刻着方格" width={1440} height={960} loading="eager" fetchPriority="high" />
            </div>
          </div>
        </section>

        <LearningApproach />

        <section id="examples" className={`${styles.wrap} ${styles.examplesSection}`} aria-labelledby="examples-heading">
          <div data-studyflow-reveal>
            <h2 id="examples-heading">下一句话，由你决定。</h2>
            <p className={styles.lede}>从求导时的一个追问，到只剩五分钟的 Python 课。切换对话，看看学习方向变了以后，StudyFlow 怎么接下去讲。</p>
          </div>
          <div data-studyflow-reveal><StudyFlowExamples /></div>
        </section>

        <ReadingStory />

        <section id="records" className={styles.recordSection} aria-labelledby="records-heading">
          <div className={`${styles.wrap} ${styles.recordGrid}`}>
            <div data-studyflow-reveal>
              <h2 id="records-heading">下次，<br />从这里接着学。</h2>
              <p className={styles.lede}>看过一次分组示范、在提示下处理空值、独立写出汇总代码，对下一节课的意义各不相同。StudyFlow 把这些进展写具体，让你知道哪一步可以略过、哪一步还值得再练。</p>
              <p className={styles.recordDetail}>想留档时，可以请它在对话里整理 Markdown。你可以自己保存，或明确指定位置让客户端写入文件。下次把记录贴回新对话，再说说今天有多少时间。</p>
              <a className={styles.textLink} href={`${project}/blob/main/assets/learning-record.md`}>查看记录模板 <ArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
            <figure className={styles.recordVisual} aria-label="学习记录示例" data-studyflow-reveal>
              <Image src="/images/studyflow-cover.webp" alt="" fill sizes="(max-width: 800px) 100vw, 58vw" />
              <div className={styles.note}>
                <div className={styles.fileName}><FileText aria-hidden="true" size={17} /> learning-record.md</div>
                <pre><code><span>## Python 表格处理</span>{'\n\n'}<span>### 已讲</span>{'\n'}读入 CSV，按类别分组。{'\n\n'}<span>### 在提示下完成</span>{'\n'}找到缺失值并选择处理方式。{'\n\n'}<span>### 已独立完成</span>{'\n'}按类别统计各组的行数。{'\n\n'}<span>### 下一步</span>{'\n'}换一份表，试着按月份汇总。</code></pre>
              </div>
            </figure>
          </div>
        </section>

        <StudyFlowUnderTheHood project={project} />

        <section id="install" className={`${styles.wrap} ${styles.install}`} aria-labelledby="install-heading">
          <div className={styles.installIntro} data-studyflow-reveal>
            <h2 id="install-heading">装进你的 AI 客户端。</h2>
            <p className={styles.lede}>下载并解压，将完整的 <code>studyflow/</code> 文件夹放进下方任一客户端的项目技能目录。也可以安装到个人目录，在多个项目里使用。</p>
            <div className={styles.actions}>
              <a className={styles.primary} href={`${project}/releases/download/v1.0.0/studyflow-1.0.0.zip`}>下载 v1.0.0 <ArrowDownToLine aria-hidden="true" size={16} /></a>
              <a className={styles.textLink} href={`${project}/blob/main/README.zh-CN.md#安装`}>完整安装说明 <ArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
          </div>
          <ul className={styles.clientList} aria-label="支持的客户端与项目安装目录" data-studyflow-reveal>
            {clients.map(({ name, folder, command }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>技能目录 <code>{folder}</code></p>
                <p>调用方式 <code>{command}</code></p>
              </li>
            ))}
          </ul>
          <div className={styles.starterPrompt} data-studyflow-reveal>
            <h3>第一次用，可以这样开口</h3>
            <blockquote>我每天有 20 分钟，想弄懂导数的直觉和常见用途。我会基本的代数，先用一个生活例子带我开始。</blockquote>
          </div>
        </section>

        <StudyFlowFaq project={project} />
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerInner}`}>
          <Link href="/"><ArrowLeft aria-hidden="true" size={15} /> 返回 zzcspace</Link>
          <a href="https://agentskills.io/specification">Agent Skills 规范 <ArrowUpRight aria-hidden="true" size={15} /></a>
        </div>
      </footer>
      <StudyFlowMotion />
    </div>
  );
}
