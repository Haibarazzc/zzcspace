'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import styles from './StudyFlowExamples.module.css';

const examples = [
  {
    id: 'tutoring',
    label: '概念讲解',
    title: '先从例子讲起。',
    description: '卡在哪一步，就从那里讲。你可以要求换个例子、少用公式，或者先跳过练习。',
    question: '我会求导，但为什么它能表示瞬时速度？先别给公式。',
    answer: '想象一辆车开到第 3 秒。分别算接下来 1 秒、0.1 秒和 0.01 秒的平均速度。时间间隔越短，算出的平均速度越接近第 3 秒那一刻的速度。',
  },
  {
    id: 'planning',
    label: '学习路线',
    title: '把目标拆成今天能做的一步。',
    description: '告诉 StudyFlow 你会什么、想学到哪一步，以及每天有多少时间。它会安排可验证的阶段，再带你开始第一节。',
    question: '我会一点 Python，每天有 20 分钟，想用两周学会清洗和汇总 CSV。',
    answer: '先学会读表格，再处理空值，最后独立完成一次按类别汇总。今天先读入 CSV，看看列名和前五行，找出要清洗的列。',
  },
  {
    id: 'reading',
    label: '资料精读',
    title: '找到结论成立的条件。',
    description: '贴一段论文、书籍或技术文档，一起理清术语、假设和论证。',
    question: '文中说“受访者均来自同一所学校”。这会怎样影响结论？',
    answer: '原文交代的是样本来源。一所学校的回答可以反映这批受访者的情况。要把结论推广到其他学校，还需要更多样本和证据。',
  },
];

export default function StudyFlowExamples() {
  const id = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = examples.length - 1;
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowLeft':
        nextIndex = index === 0 ? lastIndex : index - 1;
        break;
      case 'ArrowRight':
        nextIndex = index === lastIndex ? 0 : index + 1;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <div className={styles.stage}>
      <div className={styles.tabs} role="tablist" aria-label="学习场景">
        {examples.map((example, index) => (
          <button
            key={example.id}
            ref={(tab) => { tabs.current[index] = tab; }}
            className={styles.tab}
            type="button"
            id={`${id}-${example.id}-tab`}
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={`${id}-${example.id}-panel`}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleTabKey(event, index)}
          >
            {example.label}
          </button>
        ))}
      </div>

      {examples.map((example, index) => (
        <div
          key={example.id}
          className={styles.panel}
          id={`${id}-${example.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-${example.id}-tab`}
          hidden={activeIndex !== index}
          tabIndex={0}
        >
          <div className={styles.intro}>
            <h3>{example.title}</h3>
            <p>{example.description}</p>
          </div>

          <div className={styles.conversation}>
            <p className={styles.caption}>对话示例</p>
            <dl className={styles.messages}>
              <div className={styles.question}>
                <dt>你</dt>
                <dd>{example.question}</dd>
              </div>
              <div className={styles.answer}>
                <dt>StudyFlow</dt>
                <dd>{example.answer}</dd>
              </div>
            </dl>
          </div>
        </div>
      ))}
    </div>
  );
}
