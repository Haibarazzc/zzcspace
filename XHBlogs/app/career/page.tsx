import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import CareerMathDemo from './CareerMathDemo';
import styles from './Career.module.css';

const title = '从解题者到育人者 | 职业生涯规划';
const description = '从同伴讲题到高中数学教师。根据生涯发展报告，梳理教学动机、七项能力、三条职业路径与本科四年行动计划。';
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
    actions: [
      '用数学分析和高等代数打底。每周整理课堂概念，重做卡住的题，再尝试把关键步骤讲给别人听。',
      '阅读高中数学课标和教学设计资料，访谈 2 位教龄不同的一线教师，了解入职初期的挑战和学校看重的能力。',
    ],
    target: '计划完成 20 课时的一对一或小班辅导。每次课后写一份教学反思，最后整理出学生常见的卡点和可以尝试的讲法。',
  },
  {
    period: '大二至大三 · 2027–2029',
    title: '练好一节课',
    actions: [
      '结合专业课程、高考真题与竞赛题，建立高中与大学的概念对应笔记。写清同一个概念在高中如何使用、在大学如何严格定义。',
      '补上教育学、教育心理学和数学教学论。练习粉笔板书、几何作图及分层作业设计，并准备高中数学教师资格笔试与试讲。',
    ],
    target: '计划录制并复盘 10 次微课，整理 10 个 GeoGebra 动态课件，争取收集 20 份 StudyFlow 试用反馈，再据此改进。',
  },
  {
    period: '大四 · 2029–2030',
    title: '到课堂里检验',
    actions: [
      '准备学科教学（数学）教育硕士，同时关注教师岗位。围绕数学教育选毕业研究题目，例如研究一类压轴题的解法如何转成课堂活动。',
      '实习时争取在指导教师的支持下讲完一个班的一个章节。请教师听课、评课，再按实际反馈修改板书和作业。',
    ],
    target: '计划完成 8 周教育实习和 1 节公开课，整理 1 套可复用课例，把教学设计、课件和分层作业一起留下。',
  },
];

const abilities = [
  { name: '学科功底', start: '数学分析和高等代数正在打基础。', goal: '贯通高中概念和更严格的大学定义。', practice: '用专业课、真题和竞赛题做一份概念对应笔记。' },
  { name: '教学转化', start: '有同伴讲题和录制讲题视频的经验。', goal: '独立设计并讲完一节 40 分钟的课。', practice: '从教学目标倒推问题、例题和练习，再用微课录像复盘。' },
  { name: '表达与板书', start: '练过出镜讲解，还需要练好课堂板书。', goal: '让语言、板书和课堂节奏配合起来。', practice: '练粉笔字、几何作图和试讲，对着录像检查哪里讲急了。' },
  { name: '教育理论', start: '教育学和教育心理学仍处在自学起步阶段。', goal: '用课标和学习理论理解学生的困难。', practice: '结合教资准备阅读教育学、教育心理学和中学数学教学资料。' },
  { name: '教研能力', start: '做过科普内容，课例研究的训练还少。', goal: '独立完成一次课例研究或命题分析。', practice: '从一个课堂问题入手，保留原教案、反馈和修改依据。' },
  { name: '技术融合', start: '已经用 GeoGebra 做可视化，也开源了 StudyFlow。', goal: '做出一份把技术融进教学设计的完整课例。', practice: '用动态演示呈现变化，让分层练习检验学生能否自己用上方法。' },
  { name: '沟通共情', start: '同伴辅导让我练习从对方的反应找卡点。', goal: '在真实课堂里判断学习状态，回应个别困难。', practice: '从小班辅导、见习和听评课开始，练习用追问理解学生的思路。' },
];

const paths = [
  { name: '学科教学（数学）教育硕士', role: '主路径', benefit: '集中训练数学教学法和教育实习，适合我补足从理工科到课堂的这一段。', preparation: '提前打好教育理论基础，继续积累试讲、课件和课程设计作品。' },
  { name: '学术型硕士', role: '备选路径', benefit: '可以继续深挖数学，系统训练研究能力。', preparation: '如果之后走向教职，再主动补上教学法、课堂实习与班级管理训练。' },
  { name: '本科毕业后尝试教育岗位', role: '备选路径', benefit: '可以更早接触真实的教学或学科内容工作。', preparation: '按岗位条件准备，给继续进修和系统训练留出时间。' },
];

const reviews = [
  { title: '每月，删掉一个低效动作', text: '记下做了什么，哪项投入收效最小，再决定下个月先停掉什么。' },
  { title: '每学期，用一次教学检验', text: '对照辅导记录、试讲录像和课例更新进度，标记达成、部分达成或未达成。对落下的事写清原因，并安排下一步补救。' },
  { title: '每学年，重新看路线', text: '结合兴趣变化、课堂反馈、升学和岗位条件，更新下一年的优先顺序。' },
];

const adjustments = [
  { condition: '升学或资格准备遇到阻碍', action: '根据当时的条件，考虑先在教育岗位积累经历、继续深造，或先做学科内容和教研。' },
  { condition: '目标地区的机会变化', action: '扩大择业范围，把能否获得听课、带班和指导机会也纳入选择。' },
  { condition: '课堂使用 AI 的方式变化', action: '继续练习找出学生误解的地方、设计有梯度的问题，以及帮助学生恢复信心。' },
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
            <div className={styles.motivationCopy}>
              <h2 id="motivation-title">先看见学生<br />卡在哪一步。</h2>
              <p className={styles.lead}>高中晚自习给同学讲题时，画完辅助线，他还是没懂。我换了一个讲法，又画了一张图，直到他看清楚那一步为什么成立。</p>
              <p>我喜欢追问一个方法为什么成立，也喜欢看别人沿着一张图，把刚才卡住的地方想通。做数学和教数学都让我有机会继续学习，后一件事也让我能直接看见一段解释对别人有没有用。</p>
              <p>后来做讲题视频、用 GeoGebra 画图，我都在练怎么顺着听者的疑问找到讲解的起点。到了真实课堂，还要考虑课标、进度、班级里不同的学习基础，以及一道练习能不能让学生把方法用到新情境里。这些都是我接下来要认真学的。</p>
            </div>
            <div>
              <dl className={styles.direction}>
                <div><dt>职业目标</dt><dd>高中数学教师</dd></div>
                <div><dt>本科拟选方向</dt><dd>数学与应用数学</dd></div>
                <div><dt>升学主路径</dt><dd>学科教学（数学）教育硕士</dd></div>
              </dl>
              <nav className={styles.planLinks} aria-label="报告章节">
                <a href="#capabilities" className={styles.textLink}>七项能力盘点 <ArrowDown aria-hidden="true" size={15} /></a>
                <a href="#paths" className={styles.textLink}>三条路径比较 <ArrowDown aria-hidden="true" size={15} /></a>
              </nav>
            </div>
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

        <section id="capabilities" className={`${styles.wrap} ${styles.capabilities}`} aria-labelledby="capabilities-title">
          <h2 id="capabilities-title">我想练好的七种能力。</h2>
          <p className={styles.lead}>把高中数学教师当成目标之后，我在报告里逐项写下了现在做得到什么、毕业前想练到什么程度，以及打算怎么练。</p>
          <ul className={styles.abilityList}>
            {abilities.map(({ name, start, goal, practice }) => (
              <li key={name}>
                <h3>{name}</h3>
                <dl>
                  <div><dt>现在的起点</dt><dd>{start}</dd></div>
                  <div><dt>阶段目标</dt><dd>{goal}</dd></div>
                  <div><dt>怎么练</dt><dd>{practice}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        </section>

        <section id="paths" className={`${styles.wrap} ${styles.paths}`} aria-labelledby="paths-title">
          <h2 id="paths-title">为什么把教育硕士放在首位？</h2>
          <p className={styles.lead}>理工科训练让我能把数学讲扎实。我把教育硕士放在首位，是为了系统学习教学设计、理解学生的困难，并在真实课堂里检验讲法。</p>
          <div className={styles.pathGrid}>
            {paths.map(({ name, role, benefit, preparation }) => (
              <article key={name}>
                <p className={styles.period}>{role}</p>
                <h3>{name}</h3>
                <p>{benefit}</p>
                <p>{preparation}</p>
              </article>
            ))}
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
                  <ul className={styles.stageActions}>
                    {actions.map((action) => <li key={action}>{action}</li>)}
                  </ul>
                  <p className={styles.target}>{target}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="review" className={`${styles.wrap} ${styles.review}`} aria-labelledby="review-title">
          <div>
            <h2 id="review-title">给计划留出修改的余地。</h2>
            <p className={styles.lead}>每学期争取至少经历一次真实教学场景。回来以后，我会用实际发生的事检验计划，看看哪项能力有了进步、哪里需要换个练法。</p>
          </div>
          <ul className={styles.reviewList}>
            {reviews.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
          <div className={styles.adjustments}>
            <h3>条件变化时，我会怎么调整</h3>
            <dl>
              {adjustments.map(({ condition, action }) => <div key={condition}><dt>{condition}</dt><dd>{action}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className={styles.outlook} aria-labelledby="outlook-title">
          <div className={styles.wrap}>
            <h2 id="outlook-title">把真正讲过的课，留给别人继续用。</h2>
            <p className={styles.lead}>更长远一点，我希望能独立带完高一到高三的一轮教学，逐步形成用问题带动课堂、用建模串联知识的讲法。等教学经验更扎实，也想尝试承担竞赛或拓展课程。</p>
            <p>我会把讲过、改过的课整理成同行能接手的材料。讲到哪一步时值得画图，下一道题练的是哪种思路，学生卡住时可以怎么问，都在教案、课件和作业里尽量写清楚。这样，拿到课例的人还能按自己的课堂继续改。</p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerBar}`}>
          <Link href="/about" className={styles.textLink}><ArrowLeft aria-hidden="true" size={15} /> 关于我</Link>
          <p>正文依据 2026 年 11 月《职业生涯发展报告》整理，数学演示参考同月路演。</p>
        </div>
      </footer>
    </div>
  );
}
