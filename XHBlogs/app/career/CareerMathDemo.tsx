'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './CareerMathDemo.module.css';

const approximations = [
  { degree: 3, label: '三次近似', formula: 'x − x³/6', valueAt: (x: number) => x - x ** 3 / 6 },
  { degree: 5, label: '五次近似', formula: 'x − x³/6 + x⁵/120', valueAt: (x: number) => x - x ** 3 / 6 + x ** 5 / 120 },
] as const;

const xLimit = 3;
const yLimit = 1.65;
const xTicks = [-3, -2, -1, 0, 1, 2, 3];
const yTicks = [-1, 0, 1];

function drawGraph(canvas: HTMLCanvasElement, approximationAt: (x: number) => number) {
  const context = canvas.getContext('2d');
  const { width, height } = canvas.getBoundingClientRect();
  if (!context || width <= 1 || height <= 1) return;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);

  const left = 30;
  const top = 12;
  const right = width - 15;
  const bottom = height - 27;
  const plotWidth = right - left;
  const plotHeight = bottom - top;
  if (plotWidth <= 0 || plotHeight <= 0) return;

  const xToPixel = (x: number) => left + (x + xLimit) / (2 * xLimit) * plotWidth;
  const yToPixel = (y: number) => bottom - (y + yLimit) / (2 * yLimit) * plotHeight;

  context.fillStyle = '#342720';
  context.fillRect(left, top, plotWidth, plotHeight);
  context.fillStyle = '#e1a05216';
  context.fillRect(xToPixel(-1), top, xToPixel(1) - xToPixel(-1), plotHeight);

  context.fillStyle = '#d2bcaa';
  context.font = '11px system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'top';

  for (const x of xTicks) {
    const pixel = xToPixel(x);
    context.strokeStyle = x === 0 ? '#9e806b' : '#654b3c';
    context.beginPath();
    context.moveTo(pixel, top);
    context.lineTo(pixel, bottom);
    context.stroke();
    context.fillText(String(x).replace('-', '−'), pixel, bottom + 8);
  }

  context.textAlign = 'right';
  context.textBaseline = 'middle';

  for (const y of yTicks) {
    const pixel = yToPixel(y);
    context.strokeStyle = y === 0 ? '#9e806b' : '#654b3c';
    context.beginPath();
    context.moveTo(left, pixel);
    context.lineTo(right, pixel);
    context.stroke();
    context.fillText(String(y).replace('-', '−'), left - 8, pixel);
  }

  context.lineCap = 'round';
  context.lineJoin = 'round';

  const samples = Math.ceil(plotWidth);
  const drawCurve = (valueAt: (x: number) => number, color: string, dash: number[]) => {
    context.beginPath();
    for (let index = 0; index <= samples; index++) {
      const x = -xLimit + 2 * xLimit * index / samples;
      const pixelX = xToPixel(x);
      const pixelY = yToPixel(valueAt(x));
      if (index === 0) context.moveTo(pixelX, pixelY);
      else context.lineTo(pixelX, pixelY);
    }
    context.strokeStyle = color;
    context.lineWidth = 2.4;
    context.setLineDash(dash);
    context.stroke();
  };

  drawCurve(Math.sin, '#f5debe', []);
  drawCurve(approximationAt, '#f2aa54', [6, 5]);
}

export default function CareerMathDemo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [approximation, setApproximation] = useState<(typeof approximations)[number]>(approximations[0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => drawGraph(canvas, approximation.valueAt);
    draw();
    const resizeObserver = new ResizeObserver(draw);
    resizeObserver.observe(canvas);
    return () => resizeObserver.disconnect();
  }, [approximation]);

  return (
    <figure className={styles.chart}>
      <div className={styles.toolbar}>
        <div className={styles.controls} role="group" aria-label="选择多项式近似的次数">
          {approximations.map((option) => (
            <button
              key={option.degree}
              type="button"
              aria-pressed={approximation.degree === option.degree}
              onClick={() => setApproximation(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <code className={styles.formula}>{approximation.formula}</code>
      </div>

      <div className={styles.plot}>
        <canvas ref={canvasRef} aria-hidden="true" />
      </div>

      <figcaption className={styles.caption}>
        <ul className={styles.legend} aria-label="曲线图例">
          <li><span className={styles.sine} aria-hidden="true" />sin x</li>
          <li><span className={styles.approximation} aria-hidden="true" />{approximation.label}</li>
        </ul>
        <p className={styles.summary} aria-live="polite" aria-atomic="true">
          两条曲线在 0 附近贴近。走到 x = 2 时，sin x ≈ {Math.sin(2).toFixed(2)}，{approximation.label} ≈ {approximation.valueAt(2).toFixed(2)}。
        </p>
      </figcaption>
    </figure>
  );
}
