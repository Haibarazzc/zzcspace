'use client';

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import styles from './StudyFlowExamples.module.css';

const examples = [
  {
    id: 'tutoring',
    label: '概念讲解',
    title: '把卡住的那一步讲透。',
    description: '先用具体数字建立直觉，再顺着你的追问解释背后的原理。随时可以换个例子，或先跳过练习。',
    messages: [
      { speaker: '你', text: '小车的位置是 t² 米。为什么第 3 秒的瞬时速度是 6 米/秒？先用数字讲。' },
      { speaker: 'StudyFlow', text: '从第 3 秒开始算。接下来 1 秒、0.1 秒、0.01 秒的平均速度分别是 7、6.1、6.01 米/秒。时间间隔越短，平均速度越接近 6 米/秒。' },
      { speaker: '你', text: '那 6 是用哪个间隔算的？' },
      { speaker: 'StudyFlow', text: '这些间隔给出的是近似值。继续缩短时间间隔，当它趋近于 0 时，平均速度的极限就是 6 米/秒。这个极限是第 3 秒的瞬时速度。' },
    ],
  },
  {
    id: 'planning',
    label: '学习路线',
    title: '把目标拆成今天能做的一步。',
    description: '把现有基础、可用时间和学习目标放在一起考虑。每个阶段都落到一件能动手验证的事。',
    messages: [
      { speaker: '你', text: '我会一点 Python，每天有 20 分钟，想用两周学会清洗和汇总 CSV。' },
      { speaker: 'StudyFlow', text: '先练读表和检查数据，再处理空值，最后用一份新表独立完成按类别汇总。今天先读入练习表，找出类别列和金额列。' },
      { speaker: '你', text: '今天只剩五分钟了。' },
      { speaker: 'StudyFlow', text: '那就先用 Python 读入表格，打印列名和前五行。挑一个你想检查的值记下来，下次从这里继续。' },
    ],
  },
  {
    id: 'reading',
    label: '资料精读',
    title: '找到结论成立的条件。',
    description: '沿着原文梳理证据。看看作者观察到了什么、解释建立在哪些假设上，以及哪些问题还需要证据。',
    messages: [
      { speaker: '你', text: '假设论文写道，同一所学校的志愿者中，阅读时间较长的学生自测得分更高。这能说明阅读提高了成绩吗？' },
      { speaker: 'StudyFlow', text: '原文描述了这批受访者里的关联。原有的阅读能力或课外时间，也可能影响得分。要判断因果，还需要能排除其他解释的研究设计。' },
      { speaker: '你', text: '这个结果能推广到其他学校吗？' },
      { speaker: 'StudyFlow', text: '先把范围写清楚：「在这批受访者中观察到关联。」要判断其他学校是否也有这种关联，需要覆盖更广的样本。' },
    ],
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
      <div
        className={styles.tabs}
        style={{ '--active-tab': activeIndex } as CSSProperties}
        role="tablist"
        aria-label="学习场景"
      >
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

      <div className={styles.panels}>
        {examples.map((example, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={example.id}
              className={styles.panel}
              id={`${id}-${example.id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-${example.id}-tab`}
              aria-hidden={!isActive}
              inert={!isActive}
              tabIndex={isActive ? 0 : -1}
            >
              <div className={styles.intro}>
                <h3>{example.title}</h3>
                <p>{example.description}</p>
              </div>

              <div className={styles.conversation}>
                <p className={styles.caption}>对话示例</p>
                <dl className={styles.messages}>
                  {example.messages.map(({ speaker, text }) => (
                    <div key={text} className={speaker === '你' ? styles.question : styles.answer}>
                      <dt>{speaker}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
