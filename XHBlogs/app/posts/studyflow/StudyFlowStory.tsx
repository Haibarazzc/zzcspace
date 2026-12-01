import Image from 'next/image';
import { ArrowUpRight, ChevronDown, FileText, Folder } from 'lucide-react';
import pageStyles from './StudyFlow.module.css';
import styles from './StudyFlowStory.module.css';

const principles = [
  {
    title: '从你卡住的地方开始',
    description: '一句「我会算，但不懂为什么」就足够开始。StudyFlow 可以先给一个具体例子，再顺着你的追问补上公式和推理。',
  },
  {
    title: '今天就能上第一课',
    description: '如果目标是学会一项技能，就把时间和现有基础一起告诉它。路线会拆成能动手验证的阶段，当下就挑一小步开始。',
  },
  {
    title: '把学过的知识用起来',
    description: '愿意练习时，可以请它换一道相近的题，看看同一个方法能不能用到新情境。想直接问答案、换个例子或暂停，也随时可以。',
  },
];

const readingSteps = [
  {
    id: 'source',
    title: '原文说了什么？',
    label: '原文',
    text: '「来自同一所学校的志愿者中，阅读时间较长的学生自测得分更高。」先把作者实际报告的观察说清楚，再标出样本从哪里来。',
  },
  {
    id: 'explanation',
    title: '这句话怎么理解？',
    label: '解释',
    text: '在这批受访者中，阅读时间和自测得分有关联。原有的阅读能力、课外时间等因素，也可能影响得分。',
  },
  {
    id: 'inference',
    title: '结论能走多远？',
    label: '推断',
    text: '如果想判断阅读是否提高了成绩，需要能排除其他解释的研究设计。要了解别的学校是否也有这种关联，还需要覆盖更广的样本。',
  },
];

const faq = [
  {
    question: '我只想快速问一个问题，可以吗？',
    answer: '可以直接说「用一句话解释，不出题」。你也可以在一节课中随时改变深度、跳过练习，或先处理临时遇到的问题。',
  },
  {
    question: 'StudyFlow 能读我的论文和教材吗？',
    answer: '资料能否读取取决于你使用的客户端和当前权限。你可以粘贴相关段落，或用客户端支持的方式提供文件，让 StudyFlow 从你给出的原文开始。',
  },
  {
    question: '下次打开对话时，怎么接着学？',
    answer: '本次学习结束时，可以请 StudyFlow 输出 Markdown 记录。下次把记录贴进对话，再告诉它今天想完成什么。写入文件由你明确发起并指定位置。',
  },
  {
    question: '需要单独开通 API 或安装 Python 吗？',
    answer: '日常使用只需支持 Agent Skills 的 AI 客户端。核心教学规则采用 Markdown，无需额外配置 API、数据库或 Python。客户端自身的账号、模型和联网要求由相应平台决定。',
  },
];

export function LearningApproach() {
  return (
    <section className={styles.approach} aria-labelledby="approach-heading">
      <div className={`${pageStyles.wrap} ${styles.approachGrid}`}>
        <div data-studyflow-reveal>
          <h2 id="approach-heading">从一句提问，<br />走到真的会用。</h2>
          <p className={pageStyles.lede}>有时卡住的是公式里的一个符号，有时难的是不知道今天该从哪一步开始。我做 StudyFlow，是想让 AI 从你现在的位置开始，顺着你的反馈把这堂课讲下去。</p>
        </div>
        <ol className={styles.principles}>
          {principles.map(({ title, description }) => (
            <li key={title} data-studyflow-reveal>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ReadingStory() {
  return (
    <section id="close-reading" className={styles.reading} aria-labelledby="reading-heading">
      <div className={pageStyles.wrap}>
        <div className={styles.readingIntro} data-studyflow-reveal>
          <h2 id="reading-heading">读到结论，也读懂依据。</h2>
          <p className={pageStyles.lede}>读教材、论文或技术文档时，把原文、解释和推断分开，你就能看见一个结论是怎么得出的。下面用同一段模拟研究说明这三步。</p>
        </div>
        <div className={styles.readingGrid}>
          <figure className={styles.readingFigure} data-studyflow-reading-frame data-reading-active="source" data-studyflow-reveal>
            <div className={styles.readingImage}>
              <div className={styles.readingPhoto}>
                <Image src="/images/studyflow-deep-reading.webp" alt="窗光穿过半透明的纸页与青绿色玻璃阅读尺" fill sizes="(max-width: 800px) 100vw, 55vw" />
              </div>
            </div>
            <figcaption className={styles.readingPhases} aria-hidden="true">
              {readingSteps.map(({ id, label }) => <span key={id} data-reading-phase={id}>{label}</span>)}
            </figcaption>
          </figure>

          <ol className={styles.readingSteps} aria-label="精读示例的三个步骤">
            {readingSteps.map(({ id, title, label, text }) => (
              <li key={id} data-studyflow-step={id}>
                <div data-studyflow-reveal>
                  <p className={styles.readingLabel}>{label}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function StudyFlowUnderTheHood({ project }: { project: string }) {
  const files = [
    { name: 'SKILL.md', purpose: '从你的问题判断下一步怎么讲', icon: FileText },
    { name: 'references/', purpose: '按需加载四套教学参考', icon: Folder },
    { name: 'assets/learning-record.md', purpose: '可编辑的学习记录模板', icon: FileText },
  ];

  return (
    <section className={`${pageStyles.wrap} ${styles.implementation}`} aria-labelledby="implementation-heading">
      <div data-studyflow-reveal>
        <h2 id="implementation-heading">把教学方法，写在明处。</h2>
        <p className={pageStyles.lede}>StudyFlow 遵循开放的 Agent Skills 规范。核心规则是你能直接打开、阅读和修改的 Markdown。概念讲解、学习路线、精读和记录各有一份参考，客户端会根据当下任务按需加载。</p>
        <p className={styles.evaluation}>仓库还公开了 18 个场景的对话样例、评估标准和实际回复。遇到误解怎样纠正、中途怎样调整路线、什么时候可以保存记录，都有可以查看的例子。</p>
        <div className={styles.links}>
          <a className={pageStyles.textLink} href={`${project}/blob/main/SKILL.md`}>阅读教学规则 <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className={pageStyles.textLink} href={`${project}/blob/main/TESTING.md`}>查看测试方法 <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>

      <div className={styles.tree} data-studyflow-reveal>
        <h3><Folder size={19} aria-hidden="true" /> studyflow/</h3>
        <ul>
          {files.map(({ name, purpose, icon: Icon }) => (
            <li key={name}>
              <Icon size={16} aria-hidden="true" />
              <div><code>{name}</code><p>{purpose}</p></div>
            </li>
          ))}
        </ul>
        <p>采用 MIT 许可证开源</p>
      </div>
    </section>
  );
}

export function StudyFlowFaq({ project }: { project: string }) {
  return (
    <section className={styles.faq} aria-labelledby="faq-heading">
      <div className={`${pageStyles.wrap} ${styles.faqGrid}`}>
        <div data-studyflow-reveal>
          <h2 id="faq-heading">常见问题</h2>
          <a className={pageStyles.textLink} href={`${project}/blob/main/README.zh-CN.md`}>阅读项目文档 <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div data-studyflow-reveal>
          {faq.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
