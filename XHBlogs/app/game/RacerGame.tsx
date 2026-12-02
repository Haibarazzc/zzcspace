'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowLeft, ArrowUpLeft, ArrowUpRight, ChevronLeft, ChevronRight, Flag, Gauge, Maximize2, Minimize2, Pause, Play, RotateCcw, Trophy, Volume2, VolumeX, Zap } from 'lucide-react';
import {
  CARS, MINI_TURBO_TIME, NITRO_DURATION, Race, STRONG_TURBO_TIME, TRACK_INFO, clamp, formatTime, upcomingTurn,
  type Input, type Mode, type Phase, type RaceConfig, type TrackId,
} from './race-model';
import type { RaceAudio, RaceWorld } from './race-world';
import styles from './racer.module.css';

const DEFAULT_CONFIG: RaceConfig = { track: 'sakura', car: 0, difficulty: 1, laps: 3, mode: 'race', autoAccelerate: true };
const MODE_NAMES = { race: '竞速赛', time: '计时赛', practice: '自由练习' };
const DIFFICULTIES = ['休闲', '标准', '挑战'];
interface Result { place: number; total: number; time: number; laps: number[]; drift: number; boosts: number; topSpeed: number; rows: { name: string; color: string; time: number | null; player: boolean }[]; record: boolean }
interface Hud {
  phase: Phase;
  speed: number;
  lap: number;
  progress: number;
  trackLength: number;
  time: number;
  lapTime: number;
  place: number;
  tanks: number;
  charge: number;
  pendingCharge: number;
  drift: number;
  boost: 'nitro' | 'mini' | null;
  turn: ReturnType<typeof upcomingTurn>;
  message: string;
  countdown: number;
  order: { name: string; color: string; player: boolean; gap: string }[];
}
const EMPTY_HUD: Hud = {
  phase: 'garage', speed: 0, lap: 1, progress: 0, trackLength: 0, time: 0, lapTime: 0, place: 7,
  tanks: 1, charge: 0, pendingCharge: 0, drift: 0, boost: null, turn: null, message: '', countdown: 4, order: [],
};
function recordKey(config: RaceConfig) { return `sakura-racing-v2:${config.track}:${config.car}:${config.mode}:${config.laps}:${config.difficulty}`; }
function readRecord(config: RaceConfig) {
  try { const v = Number(localStorage.getItem(recordKey(config))); return Number.isFinite(v) && v > 0 ? v : null; } catch { return null; }
}

// ===== 全网排行榜 =====
interface BoardEntry { name: string; time: number; date: string; rank?: number }
interface Board { entries: BoardEntry[]; total: number }
function loadPlayerId() {
  try {
    let id = localStorage.getItem('racer-player-id');
    if (!id || !/^[a-f0-9-]{36}$/i.test(id)) { id = crypto.randomUUID(); localStorage.setItem('racer-player-id', id); }
    return id;
  } catch { return crypto.randomUUID(); }
}
async function apiBoard(body: Record<string, unknown>) {
  const res = await fetch('/api/racer-board', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || `HTTP ${res.status}`);
  return data as Record<string, unknown>;
}
async function fetchBoard(config: RaceConfig, signal?: AbortSignal): Promise<Board> {
  const q = new URLSearchParams({ track: config.track, car: String(config.car), mode: config.mode, laps: String(config.laps), difficulty: String(config.difficulty) });
  const res = await fetch('/api/racer-board?' + q, { signal });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if (!Array.isArray(data.entries)) throw new Error('排行榜响应格式错误');
  return data as Board;
}

export default function RacerGame() {
  const hostRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<HTMLCanvasElement>(null);
  const raceRef = useRef<Race | null>(null);
  const worldRef = useRef<RaceWorld | null>(null);
  const audioRef = useRef<RaceAudio | null>(null);
  const keys = useRef(new Set<string>());
  const touches = useRef(new Map<number, string>());
  const boostQueued = useRef(false);
  const [config, setConfig] = useState<RaceConfig>(DEFAULT_CONFIG);
  const configRef = useRef(config);
  const [hud, setHud] = useState<Hud>(EMPTY_HUD);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [sound, setSound] = useState(false);
  const [quality, setQuality] = useState<'high' | 'low'>('high');
  const qualityChoice = useRef<'high' | 'low' | null>(null);
  const [full, setFull] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [help, setHelp] = useState(false);
  const [best, setBest] = useState<number | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [retry, setRetry] = useState(0);
  const resultSaved = useRef(false);
  // 排行榜相关
  const runId = useRef(0);
  const sessionRef = useRef<Promise<string | null> | null>(null);
  const [board, setBoard] = useState<Board | null>(null);
  const [boardNote, setBoardNote] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [submitState, setSubmitState] = useState<'hidden' | 'idle' | 'busy' | 'done' | 'error'>('hidden');
  const [submitNote, setSubmitNote] = useState('');
  const [garageBoard, setGarageBoard] = useState<Board | null>(null);
  const [garageBoardNote, setGarageBoardNote] = useState('');
  const garageRequest = useRef<AbortController | null>(null);
  const clearInput = useCallback(() => { keys.current.clear(); touches.current.clear(); boostQueued.current = false; }, []);
  const invalidateRun = useCallback(() => { runId.current++; sessionRef.current = null; }, []);
  const refreshGarageBoard = useCallback((cfg: RaceConfig) => {
    garageRequest.current?.abort();
    setGarageBoard(null);
    setGarageBoardNote('');
    if (cfg.mode === 'practice') return;
    const request = new AbortController();
    garageRequest.current = request;
    setGarageBoardNote('正在读取排行榜…');
    void fetchBoard(cfg, request.signal).then(data => {
      if (!request.signal.aborted) setGarageBoard(data);
    }).catch(() => {
      if (!request.signal.aborted) setGarageBoardNote('暂时无法读取排行榜');
    });
  }, []);

  useEffect(() => {
    let cancelled = false, raf = 0, world: RaceWorld | null = null, audio: RaceAudio | null = null;
    const canvas = canvasRef.current, host = hostRef.current;
    if (!canvas || !host) return;
    setReady(false); setError('');
    const loseContext = (event: Event) => {
      event.preventDefault(); raceRef.current?.pause(); clearInput();
      setReady(false); setError('3D 画面暂时中断，请重新载入赛道。');
    };
    const pause = () => { raceRef.current?.pause(); clearInput(); };
    const visibility = () => { if (document.hidden) pause(); };
    canvas.addEventListener('webglcontextlost', loseContext);
    window.addEventListener('blur', pause); document.addEventListener('visibilitychange', visibility);
    void import('./race-world').then(({ RaceWorld, RaceAudio }) => {
      if (cancelled) return;
      const race = new Race(configRef.current); raceRef.current = race;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const preset = qualityChoice.current ?? (window.matchMedia('(pointer: coarse)').matches ? 'low' : 'high');
      world = new RaceWorld(canvas, host, race, reduceMotion);
      world.setQuality(preset);
      setQuality(preset);
      audio = new RaceAudio(); audioRef.current = audio; worldRef.current = world;
      setReady(true); setSound(false); setHud(EMPTY_HUD); setResult(null); setBest(readRecord(configRef.current));
      refreshGarageBoard(configRef.current);
      let last = performance.now(), lastUi = 0, lastRender = 0, previousCount = 4, previousPhase: Phase = 'garage';
      const frame = (now: number) => {
        if (cancelled) return;
        const dt = Math.min(.1, (now - last) / 1000); last = now;
        const race = raceRef.current!;
        const touchKeys = new Set(touches.current.values());
        const pressed = (key: string) => keys.current.has(key) || touchKeys.has(key);
        const input: Input = { steer: Number(pressed('ArrowLeft') || pressed('KeyA')) - Number(pressed('ArrowRight') || pressed('KeyD')),
          accelerate: pressed('ArrowUp') || pressed('KeyW'), brake: pressed('ArrowDown') || pressed('KeyS'),
          drift: pressed('ShiftLeft') || pressed('ShiftRight'), boost: pressed('Space') || boostQueued.current };
        boostQueued.current = false;
        race.update(dt, input);
        const running = race.phase === 'racing' || race.phase === 'countdown';
        const phaseChanged = race.phase !== previousPhase;
        if (!document.hidden && (running || phaseChanged || now - lastRender > (race.phase === 'garage' && !reduceMotion ? 34 : 140))) {
          world!.render(race, Math.min(.1, (now - (lastRender || last)) / 1000), pressed('KeyQ'));
          lastRender = now;
        }
        if (running || phaseChanged) audio!.update(race);
        const countdown = Math.ceil(race.countdown);
        if (race.phase === 'countdown' && countdown !== previousCount) { audio!.beep(countdown === 0 ? 880 : 440); previousCount = countdown; }
        if (race.phase === 'racing' && previousPhase === 'countdown') audio!.beep(880);
        if (race.phase === 'finished' && !resultSaved.current) {
          resultSaved.current = true;
          const old = readRecord(race.config), newBest = old === null || race.time < old;
          if (newBest) { try { localStorage.setItem(recordKey(race.config), String(race.time)); } catch { /* Storage is optional. */ } setBest(race.time); }
          setResult({ place: race.place, total: race.racers.length, time: race.time, laps: [...race.player.lapTimes], drift: race.totalDrift,
            boosts: race.boostsUsed, topSpeed: race.topSpeed, record: newBest,
            rows: race.order.map(r => ({ name: r.name, color: r.color, time: r.finishedAt, player: r.id === 0 })) });
          clearInput(); audio!.beep(1047);
          if (race.config.mode !== 'practice') {
            const completedRun = runId.current;
            const isCurrent = () => !cancelled && completedRun === runId.current;
            setSubmitNote('正在连接排行榜…');
            void (sessionRef.current ?? Promise.resolve(null)).then(sessionId => {
              if (!isCurrent()) return;
              setSubmitState(sessionId ? 'idle' : 'hidden');
              setSubmitNote(sessionId ? '' : '本局暂时无法上榜');
            });
            void fetchBoard(race.config).then(data => {
              if (isCurrent()) setBoard(data);
            }).catch(() => {
              if (isCurrent()) setBoardNote('暂时无法读取排行榜');
            });
          }
        }
        if (phaseChanged || (running && now - lastUi > 70)) {
          const p = race.player, order = race.order, leader = order[0];
          setHud({ phase: race.phase, speed: Math.round(p.speed * 3.6), lap: Math.max(1, p.lap + 1),
            progress: clamp(p.distance / race.track.length - p.lap, 0, 1), trackLength: race.track.length,
            time: race.time, lapTime: race.time - p.lapStart,
            place: order.findIndex(r => r.id === 0) + 1, tanks: p.tanks, charge: p.charge,
            pendingCharge: p.tanks < 2 ? Math.min(100 - p.charge, p.driftCharge) : 0,
            drift: p.drifting ? p.driftTime : 0, boost: p.boostTime > 0 ? 'nitro' : p.miniTime > 0 ? 'mini' : null,
            turn: race.phase === 'racing' && p.speed > 18 ? upcomingTurn(race.track, p.distance) : null,
            message: race.messageTime > 0 ? race.message : '', countdown,
            order: order.map(r => ({ name: r.name, color: r.color, player: r.id === 0, gap: r.finishedAt !== null ? '已冲线' : r.id === leader.id ? '领跑' : `+${Math.max(0, Math.round(leader.distance - r.distance))} m` })) });
          if (mapRef.current) world!.drawMap(mapRef.current, race);
          lastUi = now;
        }
        previousPhase = race.phase;
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }).catch(() => { if (!cancelled) { setError('无法启动 3D 赛道。请开启浏览器硬件加速，或换一个支持 WebGL 2 的浏览器。'); setReady(false); } });
    return () => {
      cancelled = true; cancelAnimationFrame(raf); world?.dispose(); audio?.dispose(); worldRef.current = null; audioRef.current = null;
      invalidateRun();
      garageRequest.current?.abort();
      canvas.removeEventListener('webglcontextlost', loseContext); window.removeEventListener('blur', pause); document.removeEventListener('visibilitychange', visibility); clearInput();
    };
  }, [retry, clearInput, invalidateRun, refreshGarageBoard]);

  const configure = (patch: Partial<RaceConfig>) => {
    const next = { ...configRef.current, ...patch }; configRef.current = next; setConfig(next);
    const race = new Race(next); raceRef.current = race; worldRef.current?.rebuild(race); setBest(readRecord(next));
    if (patch.autoAccelerate === undefined) refreshGarageBoard(next);
  };
  const submitScore = async () => {
    const race = raceRef.current;
    if (!race || race.phase !== 'finished' || !sessionRef.current || (submitState !== 'idle' && submitState !== 'error')) return;
    const name = playerName.trim();
    if (!name || [...name].length > 12) { setSubmitState('error'); setSubmitNote('昵称请填 1～12 个字符'); return; }
    const completedRun = runId.current;
    setSubmitState('busy'); setSubmitNote('正在提交…');
    try {
      const sessionId = await sessionRef.current;
      if (!sessionId || completedRun !== runId.current) return;
      const data = await apiBoard({ action: 'finish', sessionId, name,
        config: race.config, time: race.player.finishedAt ?? race.time });
      if (completedRun !== runId.current) return;
      try { localStorage.setItem('racer-name', name); } catch { /* 可选 */ }
      setSubmitState('done');
      setSubmitNote(data.rank ? `已上榜 · 当前第 ${data.rank} 名` : '已上榜');
      void fetchBoard(race.config).then(data => {
        if (completedRun === runId.current) setBoard(data);
      }).catch(() => {});
    } catch (err) {
      if (completedRun !== runId.current) return;
      setSubmitState('error');
      setSubmitNote(err instanceof Error ? err.message : '提交失败，请稍后再试');
    }
  };
  const start = () => {
    const race = raceRef.current;
    if (!ready || !race || race.phase === 'countdown' || race.phase === 'racing') return;
    clearInput(); resultSaved.current = false; setResult(null); setHelp(false);
    invalidateRun();
    setBoard(null); setBoardNote(''); setSubmitState('hidden'); setSubmitNote('');
    try { setPlayerName(localStorage.getItem('racer-name') || ''); } catch { /* 可选 */ }
    race.start();
    worldRef.current?.resetEffects();
    shellRef.current?.focus({ preventScroll: true });
    sessionRef.current = race.config.mode === 'practice' ? null
      : Promise.resolve().then(() => apiBoard({ action: 'start', playerId: loadPlayerId() }))
        .then(data => typeof data.sessionId === 'string' ? data.sessionId : null).catch(() => null);
  };
  const garage = () => {
    invalidateRun();
    clearInput();
    raceRef.current?.reset();
    worldRef.current?.resetEffects();
    setResult(null);
    setHelp(false);
    refreshGarageBoard(configRef.current);
  };
  const pause = () => { clearInput(); raceRef.current?.pause(); };
  const resume = () => { clearInput(); raceRef.current?.resume(); setHelp(false); shellRef.current?.focus({ preventScroll: true }); };
  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (shellRef.current?.requestFullscreen) await shellRef.current.requestFullscreen();
      else setExpanded(v => !v);
    } catch { setExpanded(v => !v); }
  };
  useEffect(() => {
    const update = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', update); return () => document.removeEventListener('fullscreenchange', update);
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const old = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = old; };
  }, [expanded]);
  useEffect(() => {
    if (hud.phase === 'paused') shellRef.current?.querySelector<HTMLButtonElement>('[role="dialog"] button')?.focus({ preventScroll: true });
    if (hud.phase === 'finished') shellRef.current?.querySelector<HTMLElement>('#result-title')?.focus({ preventScroll: true });
    if (hud.phase === 'countdown') shellRef.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [hud.phase]);
  const onPointerDown = (event: PointerEvent<HTMLButtonElement>, key: string) => {
    event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); touches.current.set(event.pointerId, key);
    if (key === 'Space') boostQueued.current = true;
  };
  const onPointerUp = (event: PointerEvent<HTMLButtonElement>) => { touches.current.delete(event.pointerId); };
  const touchButton = (key: string) => ({ onPointerDown: (e: PointerEvent<HTMLButtonElement>) => onPointerDown(e, key), onPointerUp, onPointerCancel: onPointerUp, onLostPointerCapture: onPointerUp });
  const active = hud.phase !== 'garage' && hud.phase !== 'finished';
  const paused = hud.phase === 'paused';
  const currentCar = CARS[config.car];
  const track = TRACK_INFO[config.track];
  const racingOpponents = config.mode === 'race';
  const turboReady = hud.drift >= MINI_TURBO_TIME;
  const strongTurbo = hud.drift >= STRONG_TURBO_TIME;
  const driftCue = strongTurbo ? '松开漂移 · 强力小喷' : turboReady ? '松开漂移 · 小喷就绪' : '保持漂移 · 集气中';

  return (
    <div className={styles.wrapper}>
      <section ref={shellRef} className={`${styles.shell} ${expanded ? styles.expanded : ''}`} data-phase={hud.phase} data-boost={active ? hud.boost : undefined}
        tabIndex={0} aria-label="樱花公路赛车游戏"
        onKeyDown={e => {
          const race = raceRef.current;
          if (!race) return;
          if (e.code === 'Tab' && (race.phase === 'paused' || race.phase === 'finished')) {
            const dialog = shellRef.current?.querySelector<HTMLElement>('[role="dialog"]');
            const controls = dialog?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled)');
            const first = controls?.[0], last = controls?.[controls.length - 1];
            if (first && last) {
              if (e.shiftKey && (document.activeElement === first || document.activeElement?.id === 'result-title')) { e.preventDefault(); last.focus(); }
              else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
          }
          if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;
          if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) {
            if (expanded && e.code === 'Escape') setExpanded(false);
            else if (race.phase === 'paused') resume();
            else pause();
            e.preventDefault();
            return;
          }
          if (e.target instanceof HTMLButtonElement) return;
          if (e.code === 'Enter' && (race.phase === 'garage' || race.phase === 'finished')) { e.preventDefault(); start(); return; }
          if (race.phase !== 'racing' && race.phase !== 'countdown') return;
          if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyQ', 'KeyR'].includes(e.code)) {
            e.preventDefault(); keys.current.add(e.code);
            if (e.code === 'Space' && !e.repeat) boostQueued.current = true;
            if (e.code === 'KeyR' && !e.repeat) race.recover();
          }
        }} onKeyUp={e => { keys.current.delete(e.code); }}
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node)) { raceRef.current?.pause(); clearInput(); } }}>
        <div ref={hostRef} className={styles.world}><canvas ref={canvasRef} aria-label="3D 赛车画面，比赛信息见屏幕仪表" /></div>
        <div className={styles.vignette} />
        <div className={styles.toolbar} inert={paused || hud.phase === 'finished'}>
          <span className={styles.brand}><Flag size={17} /> {active ? track.name : '赛车车库'}{active && <span>{MODE_NAMES[config.mode]}</span>}</span>
          <div className={styles.tools}>
            {active && <button aria-label="暂停比赛" onClick={pause}><Pause size={17} /></button>}
            <button aria-label={sound ? '关闭音效' : '开启音效'} aria-pressed={sound} onClick={async () => setSound(await audioRef.current?.toggle() ?? false)} disabled={!ready}>{sound ? <Volume2 size={17} /> : <VolumeX size={17} />}</button>
            <button aria-label={full || expanded ? '退出全屏' : '全屏游戏'} onClick={() => expanded ? setExpanded(false) : void toggleFullscreen()}>{full || expanded ? <Minimize2 size={17} /> : <Maximize2 size={17} />}</button>
          </div>
        </div>

        {!ready && <div className={styles.loading} role={error ? 'alert' : 'status'}>
          <Flag size={30} /><strong>{error ? '赛道未能载入' : '正在准备发车'}</strong><p>{error || '组装赛车，点亮赛道…'}</p>
          {error && <button className={styles.primary} onClick={() => setRetry(v => v + 1)}>重新载入 <RotateCcw size={17} /></button>}
        </div>}

        {ready && hud.phase === 'garage' && <div className={styles.garage}>
          <div className={styles.intro}><h2>{track.name}</h2><p>{track.width} 米宽赛道 · {track.difficulty}</p></div>
          <div className={styles.carPicker}>
            <div className={styles.carName}><span><small>当前赛车 · {currentCar.label}</small><strong>{currentCar.name}</strong></span></div>
            <div className={styles.carOptions} aria-label="选择赛车">
              {CARS.map((car, i) => <button key={car.name} aria-label={car.name} aria-pressed={config.car === i} className={config.car === i ? styles.carSelected : ''} onClick={() => configure({ car: i })} style={{ '--car-color': car.color } as CSSProperties}><span />{car.label}</button>)}
            </div>
            <div className={styles.specs}><span>极速 <b>{Math.round(currentCar.maxSpeed * 3.6)}</b> km/h</span><span>操控 <b>{currentCar.handling > 1 ? '灵敏' : currentCar.handling < 1 ? '稳重' : '均衡'}</b></span><span>氮气 <b>{(NITRO_DURATION * currentCar.boost).toFixed(1)}</b> 秒</span></div>
          </div>
          <div className={styles.setup}>
            <div className={styles.setupTitle}><span>比赛设置</span><Flag size={21} /></div>
            <div className={styles.field}><span className={styles.label}>选择赛道</span><div className={styles.trackOptions}>
              {(Object.keys(TRACK_INFO) as TrackId[]).map(id => <button key={id} onClick={() => configure({ track: id })} aria-pressed={config.track === id} className={config.track === id ? styles.selected : ''}><span className={`${styles.trackThumbnail} ${id === 'coast' ? styles.coast : ''}`}><Flag size={25} /></span><strong>{TRACK_INFO[id].name}</strong><small>{id === 'sakura' ? '樱林 · 宽阔长弯' : '海岸 · 连续 S 弯'}</small></button>)}
            </div></div>
            <div className={styles.field}><span className={styles.label} id="race-mode">比赛模式</span><div className={styles.segmented} role="group" aria-labelledby="race-mode">{(['race', 'time', 'practice'] as Mode[]).map(mode => <button key={mode} aria-pressed={config.mode === mode} onClick={() => configure({ mode })}>{MODE_NAMES[mode]}</button>)}</div></div>
            <div className={styles.selectRow}>
              <label><span className={styles.label}>对手难度</span><select aria-label="对手难度" value={config.difficulty} onChange={e => configure({ difficulty: Number(e.target.value) })} disabled={!racingOpponents}>{DIFFICULTIES.map((name, i) => <option key={name} value={i}>{racingOpponents ? `${name} · 7 位对手` : '无 AI 对手'}</option>)}</select></label>
              <label><span className={styles.label}>圈数</span><select aria-label="圈数" value={config.laps} disabled={config.mode === 'practice'} onChange={e => configure({ laps: Number(e.target.value) })}>{[1, 2, 3].map(n => <option key={n} value={n}>{n} 圈</option>)}</select></label>
            </div>
            <label className={styles.auto}><input type="checkbox" checked={config.autoAccelerate} onChange={e => configure({ autoAccelerate: e.target.checked })} /><span>自动油门 <small>专注转向和漂移</small></span></label>
            <button className={styles.primary} onClick={start}>{config.mode === 'practice' ? '进入练习' : '开始比赛'}<ArrowUpRight size={22} /></button>
            <div className={styles.record}><Trophy size={14} />{config.mode === 'practice' ? '不限圈数' : best ? `本机纪录 ${formatTime(best)}` : '暂无本机纪录'}</div>
          </div>
        </div>}

        {ready && active && <div className={styles.hud} inert={paused}>
          <div className={styles.raceTop}>
            {racingOpponents && <div className={styles.position} aria-label="当前名次">
              <strong>{String(hud.place).padStart(2, '0')}</strong><span>/ 08</span>
            </div>}
            <div className={styles.lap}>
              <div><span>{config.mode === 'practice' ? '练习圈' : '圈数'}</span><strong>{hud.lap}<small> / {config.mode === 'practice' ? '∞' : config.laps}</small></strong></div>
              <div className={styles.lapProgress} aria-label="本圈进度"><i style={{ transform: `scaleX(${hud.progress})` }} /></div>
            </div>
            <div className={styles.timer} aria-label="比赛计时"><strong>{formatTime(hud.time)}</strong><span>本圈 {formatTime(hud.lapTime)}</span></div>
          </div>
          {racingOpponents && <ol className={styles.standings} aria-label="实时排名">
            {hud.order.map((r, i) => <li key={r.name} className={r.player ? styles.you : ''}>
              <b>{i + 1}</b><i style={{ backgroundColor: r.color }} /><span>{r.name}</span><em>{r.gap}</em>
            </li>)}
          </ol>}
          {hud.turn && <div className={styles.turnHint} data-sharp={hud.turn.sharp}>
            {hud.turn.left ? <ArrowUpLeft size={24} /> : <ArrowUpRight size={24} />}
            <span><strong>{hud.turn.left ? '左' : '右'}{hud.turn.sharp ? '急弯' : '弯'}</strong><small>{Math.round(hud.turn.distance / 5) * 5} 米</small></span>
          </div>}
          <div className={styles.miniMap}>
            <canvas ref={mapRef} width={240} height={240} aria-label="赛道小地图，箭头为玩家，青色圆点为加速带" />
            <span>{(hud.trackLength / 1000).toFixed(2)} km / 圈</span>
          </div>
          <div className={styles.driveInstruments}>
            {hud.drift > .08 && <div className={styles.driftNotice} data-ready={turboReady} data-strong={strongTurbo}>
              <strong>{driftCue}</strong>
              <div className={styles.driftMeter} style={{ '--mini-threshold': `${MINI_TURBO_TIME / STRONG_TURBO_TIME * 100}%` } as CSSProperties}>
                <i style={{ transform: `scaleX(${Math.min(hud.drift / STRONG_TURBO_TIME, 1)})` }} />
              </div>
            </div>}
            <div className={styles.speed}><strong>{hud.speed.toString().padStart(3, '0')}</strong><span>km/h</span></div>
            <div className={styles.nitro} aria-label={`氮气剩余 ${hud.tanks} 瓶，已集气 ${Math.round(hud.charge)}%`}>
              <div className={styles.tanks}>{[0, 1].map(i => <span key={i} className={hud.tanks > i ? styles.tankReady : ''}>
                <Zap size={17} fill={hud.tanks > i ? 'currentColor' : 'none'} />
              </span>)}<strong>N₂O</strong></div>
              <div className={styles.charge}>
                <i style={{ width: `${hud.charge}%` }} />
                <i className={styles.pendingCharge} style={{ width: `${hud.pendingCharge}%` }} />
              </div>
            </div>
          </div>
          {hud.message && <div className={styles.message} role="status">{hud.message}</div>}
          {hud.phase === 'countdown' && <div className={styles.countdown}><strong>{hud.countdown > 3 ? 'READY' : Math.max(1, hud.countdown)}</strong><span>自动油门{config.autoAccelerate ? '已开启' : '已关闭 · 按住 ↑ 加速'}</span></div>}
          <div className={styles.touchControls} aria-label="触屏驾驶控制">
            <div><button aria-label="向左转向" {...touchButton('ArrowLeft')}><ChevronLeft /></button><button aria-label="向右转向" {...touchButton('ArrowRight')}><ChevronRight /></button></div>
            <div className={styles.touchActions}><button aria-label="刹车" {...touchButton('ArrowDown')}>刹车</button>{!config.autoAccelerate && <button aria-label="油门" {...touchButton('ArrowUp')}>油门</button>}<button className={styles.touchDrift} aria-label="漂移" {...touchButton('ShiftLeft')}>漂移</button><button className={styles.touchBoost} data-loaded={hud.tanks > 0} aria-label="释放氮气" {...touchButton('Space')}><Zap size={18} /><span>N₂O</span></button></div>
          </div>
        </div>}

        {ready && paused && <div className={styles.overlay}><div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="pause-title"><h2 id="pause-title">比赛暂停</h2><button className={styles.primary} onClick={resume}>继续比赛 <Play size={18} /></button><div className={styles.dialogActions}><button onClick={start}><RotateCcw size={15} />重新发车</button><button onClick={garage}><ArrowLeft size={15} />返回车库</button></div><button className={styles.textButton} onClick={() => setHelp(v => !v)} aria-expanded={help}>查看操作说明</button>{help && <div className={styles.pauseHelp}>WASD / 方向键驾驶<br />Shift + 转向起漂，反打修正路线<br />提示小喷就绪时松开 Shift<br />空格释放氮气 · R 回正 · Q 后视</div>}</div></div>}

        {ready && hud.phase === 'finished' && result && <div className={styles.overlay}><div className={`${styles.dialog} ${styles.result}`} role="dialog" aria-modal="true" aria-labelledby="result-title"><div className={styles.resultHeading}><Trophy size={34} />{result.record && <span>刷新本机纪录</span>}</div><h2 id="result-title" tabIndex={-1}>{result.total > 1 ? `第 ${result.place} 名` : '计时完成'}</h2><div className={styles.resultTime}>{formatTime(result.time)}</div><p>{track.name} · {config.laps} 圈 · {currentCar.name}</p><div className={styles.resultColumns}><div><h3>比赛排名</h3><ol>{result.rows.map((r, i) => <li key={r.name} className={r.player ? styles.resultYou : ''}><b>{i + 1}</b><span>{r.name}</span><em>{r.time !== null ? formatTime(r.time) : '未冲线'}</em></li>)}</ol></div><div><h3>你的表现</h3>{result.laps.map((time, i) => <div className={styles.lapResult} key={i}><span>第 {i + 1} 圈</span><b>{formatTime(time)}</b></div>)}<div className={styles.lapResult}><span>最高时速</span><b>{Math.round(result.topSpeed)} km/h</b></div><div className={styles.lapResult}><span>漂移 / 氮气</span><b>{result.drift.toFixed(1)}s / {result.boosts} 次</b></div></div></div>
              {config.mode !== 'practice' && <div className={styles.board}>
                <div className={styles.boardHead}><h3><Trophy size={15} /> 全网排行</h3>
                  {(submitState === 'idle' || submitState === 'error') && <form className={styles.boardSubmit} onSubmit={e => { e.preventDefault(); void submitScore(); }}>
                    <input value={playerName} maxLength={24} placeholder="你的昵称" aria-label="排行榜昵称" onChange={e => setPlayerName(e.target.value)} />
                    <button type="submit">提交成绩</button>
                  </form>}
                  {submitState === 'busy' && <span className={styles.boardNote}>{submitNote}</span>}
                  {submitState === 'done' && <span className={styles.boardNoteOk}>{submitNote}</span>}
                  {submitState === 'error' && <span className={styles.boardNoteErr}>{submitNote}</span>}
                  {submitState === 'hidden' && <span className={styles.boardNote}>{submitNote}</span>}
                </div>
                {board ? <ol className={styles.boardList}>
                  {board.entries.map(e => <li key={e.rank}><b>{e.rank}</b><span>{e.name}</span><em>{formatTime(e.time)}</em></li>)}
                  {board.entries.length === 0 && <li className={styles.boardEmpty}>虚位以待，第一个上榜的就是你。</li>}
                </ol> : <p className={styles.boardNote}>{boardNote || '正在拉取排行榜…'}</p>}
                {board && board.total > board.entries.length && <p className={styles.boardNote}>共 {board.total} 条成绩</p>}
              </div>}
              <button className={styles.primary} onClick={start}>再跑一场 <RotateCcw size={18} /></button><button className={styles.textButton} onClick={garage}>返回车库，换条赛道</button></div></div>}
      </section>
      <div className={styles.bottomBar}>
        <div className={styles.keyboardHelp}><span><kbd>↑</kbd><kbd>↓</kbd> 油门 / 刹车</span><span><kbd>←</kbd><kbd>→</kbd> 转向</span><span><kbd>Shift</kbd> 漂移</span><span><kbd>Space</kbd> 氮气</span><span><kbd>P</kbd> 暂停</span><span><kbd>R</kbd> 回正</span><span><kbd>Q</kbd> 后视</span></div>
        <label className={styles.quality}><Gauge size={14} /><select aria-label="画面质量" value={quality} onChange={e => {
          const preset = e.target.value as 'high' | 'low';
          qualityChoice.current = preset;
          setQuality(preset);
          worldRef.current?.setQuality(preset);
        }}><option value="high">精致画面</option><option value="low">流畅优先</option></select></label>
      </div>
      <p className={styles.notes}>转向时按住漂移，反打修正路线，出弯松开触发小喷。干净出弯后，集到的气会计入氮气槽。</p>
      {ready && hud.phase === 'garage' && config.mode !== 'practice' && <section className={styles.garageBoard} aria-labelledby="garage-board">
        <div className={styles.boardHead}>
          <h3 id="garage-board"><Trophy size={15} /> 全网排行</h3>
          <button className={styles.boardRefresh} onClick={() => refreshGarageBoard(config)} aria-label="刷新排行榜">刷新</button>
        </div>
        {garageBoard?.entries.length ? <ol className={styles.boardList}>
          {garageBoard.entries.slice(0, 5).map(entry => <li key={entry.rank}><b>{entry.rank}</b><span>{entry.name}</span><em>{formatTime(entry.time)}</em></li>)}
        </ol> : <p className={styles.boardNote}>{garageBoard ? '暂无榜单成绩' : garageBoardNote}</p>}
      </section>}
    </div>
  );
}
