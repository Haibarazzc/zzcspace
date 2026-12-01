import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import CareerMathDemo from './CareerMathDemo';
import styles from './Career.module.css';

const title = '从解题者到育人者 | 职业生涯规划';
const description = '我的高中数学教师成长规划。从给同学讲题、做数学可视化，到本科四年的教学实践、教育硕士准备和阶段复盘。';
const heroImage = '/images/career-geometry.webp';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/career' },
  openGraph: { title, description, images: [{ url: heroImage, width: 1440, height: 960 }] },
  twitter: { card: 'summary_large_image', title, description, images: [heroImage] },
};

const stages = [
  {
    period: '大一 · 2026–2027',
    title: '打牢数学基础',
    actions: '用数学分析和高等代数打基础。阅读高中数学课标和教学设计资料，访谈一线教师，并尝试参与公益辅导。',
    target: '计划完成 20 课时的一对一或小班辅导，每次记下一个学生卡住的地方，想清楚下次该怎么换一种讲法。',
  },
  {
    period: '大二至大三 · 2027–2029',
    title: '练好一节课',
    actions: '梳理高中概念和大学数学之间的联系。补上教育学、教育心理学和数学教学论，练习板书、试讲与分层作业设计，并准备高中数学教师资格。',
    target: '计划录制并复盘 10 次微课，整理 10 个 GeoGebra 动态课件，尝试收集 StudyFlow 的使用反馈。',
  },
  {
    period: '大四 · 2029–2030',
    title: '到课堂里检验',
    actions: '准备学科教学（数学）教育硕士，同时关注教师岗位。把数学教育相关的毕业研究和课堂实践连起来，请指导教师听课、评课。',
    target: '计划完成 8 周教育实习和 1 节公开课，留下一套包含教学设计、动态课件与分层作业的可复用课例。',
  },
];

const reviews = [
  { title: '每月，删掉一个低效动作', text: '记下做了什么，哪项投入收效最小，再决定下个月先停掉什么。' },
  { title: '每学期，用一次教学检验', text: '对照课时、试讲和作品回看进展。把没做到的事写明原因，再安排具体补救。' },
  { title: '每学年，重新看路线', text: '结合兴趣变化、课堂反馈、升学和岗位条件，更新下一年的优先顺序。' },
];

export default function CareerPage() {
  return (
    <div className={styles.page} data-standalone-page>
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.headerBar}`}>
          <Link href="/" className={styles.home}><ArrowLeft aria-hidden="true" size={15} /> zzcspace</Link>
          <nav aria-label="职业生涯规划页内导航">
            <a href="#practice">教学实践</a>
            <a href="#roadmap">四年路线</a>
            <a className={styles.reviewNav} href="#review">复盘与调整</a>
          </nav>
        </div>
      </header>

      <main>
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="career-title">
          <div>
            <p className={styles.eyebrow}>职业生涯规划 · 高中数学教育</p>
            <h1 id="career-title">从解题者，<br />到育人者。</h1>
            <p className={styles.lead}>我想成为一名高中数学教师。把抽象过程画出来，把每一步的理由讲清楚，让学生也能自己走出下一步。</p>
            <a href="#roadmap" className={styles.primary}>看四年路线 <ArrowDown aria-hidden="true" size={16} /></a>
          </div>
          <figure className={styles.heroImage}>
            <Image src={heroImage} alt="方格纸上画着一个三角形，一条橙色辅助线连接顶点与底边" width={1440} height={960} loading="eager" fetchPriority="high" />
          </figure>
        </section>

        <section className={styles.motivation} aria-labelledby="motivation-title">
          <div className={`${styles.wrap} ${styles.motivationGrid}`}>
            <div>
              <h2 id="motivation-title">先看见学生<br />卡在哪一步。</h2>
              <p className={styles.lead}>高中晚自习给同学讲题时，画完辅助线，他还是没懂。我换了一个讲法，又画了一张图，直到他看清楚那一步为什么成立。</p>
              <p>后来做讲题视频、用 GeoGebra 画图，我都在练同一件事：顺着学生的疑问，找到一个能把思路讲清楚的起点。大学里，我想把这份兴趣练成备课、讲课和复盘的能力。</p>
            </div>
            <dl className={styles.direction}>
              <div><dt>职业目标</dt><dd>高中数学教师</dd></div>
              <div><dt>本科拟选方向</dt><dd>数学与应用数学</dd></div>
              <div><dt>升学主路径</dt><dd>学科教学（数学）教育硕士</dd></div>
            </dl>
          </div>
        </section>

        <section id="practice" className={`${styles.wrap} ${styles.practice}`} aria-labelledby="practice-title">
          <h2 id="practice-title">已经开始做的三件事。</h2>
          <div className={styles.practiceGrid}>
            <div className={styles.mathFeature}>
              <CareerMathDemo />
              <h3>把抽象过程画出来</h3>
              <p>我用 GeoGebra 把 <var>sin x</var> 和它在 0 附近的三次、五次近似画在一起。试着切换曲线，可以观察它们在哪里贴近，又在哪里开始分开。</p>
            </div>
            <div className={styles.practiceNotes}>
              <article>
                <h3>把解释做成能回看的内容</h3>
                <p>我制作过数学讲题和 AI 科普视频。选题时先找到容易卡住的一步，写稿时把它展开，录完后再读反馈，看看下一次哪里值得换个例子。</p>
              </article>
              <article>
                <h3>把 AI 当成备课和练习的助手</h3>
                <p>我开源了 StudyFlow，把讲解、追问、纠错和换题练习写成一套可读的规则。接下来想试着把它和动态课件一起放进教学设计里，观察它什么时候帮得上忙。</p>
                <Link href="/posts/studyflow" className={styles.textLink}>看 StudyFlow 项目 <ArrowUpRight aria-hidden="true" size={16} /></Link>
              </article>
            </div>
          </div>
        </section>

        <section id="roadmap" className={styles.roadmap} aria-labelledby="roadmap-title">
          <div className={styles.wrap}>
            <h2 id="roadmap-title">四年，每一步都有验收。</h2>
            <p className={styles.lead}>数学功底是主线，教学能力和教育理解一起补。下面是计划中的目标，我会用辅导记录、试讲录像和课例检查自己的进展。</p>
            <ol className={styles.timeline}>
              {stages.map(({ period, title, actions, target }) => (
                <li key={period}>
                  <p className={styles.period}>{period}</p>
                  <h3>{title}</h3>
                  <p>{actions}</p>
                  <p className={styles.target}>{target}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="review" className={`${styles.wrap} ${styles.review}`} aria-labelledby="review-title">
          <div>
            <h2 id="review-title">给计划留出修改的余地。</h2>
            <p className={styles.lead}>如果条件变化，我也会考虑学术型硕士、先就业再提升，或到教育内容和教研方向积累经验。判断一条路是否值得走，最终还是看它能不能让我把数学教得更明白。</p>
          </div>
          <ul className={styles.reviewList}>
            {reviews.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerBar}`}>
          <Link href="/about" className={styles.textLink}><ArrowLeft aria-hidden="true" size={15} /> 关于我</Link>
          <p>依据 2026 年 11 月的生涯发展报告及路演材料整理。</p>
        </div>
      </footer>
    </div>
  );
}
