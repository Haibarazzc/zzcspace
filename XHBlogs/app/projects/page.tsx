import type { Metadata } from 'next';
import { ArrowRight, Bike, Building2, Flower2, PawPrint, Store } from 'lucide-react';
import Navbar from '../../components/Navbar';

export const metadata: Metadata = {
  title: '互动项目 · zzcspace',
  description: '体验鹈鹕骑行、南科大 3D 沙盘、樱花古境、狮小新和雨夜便利店。',
};

const scenes = [
  {
    title: '南科大 3D 沙盘',
    description: '从空中俯瞰校园，点选建筑查看地点与备注。',
    href: '/portfolio/campus3d/',
    icon: Building2,
  },
  {
    title: '樱花古境',
    description: '旋转镜头游览樱花庭院，切换晨光、暮色和夜景。',
    href: '/portfolio/qixia/',
    icon: Flower2,
  },
  {
    title: '狮小新',
    description: '和书院吉祥物互动，在庭院里拍一张明信片。',
    href: '/portfolio/shizi/',
    icon: PawPrint,
  },
  {
    title: '雨夜便利店',
    description: '拖动镜头，看看雨中亮着灯的街角小店。',
    href: '/portfolio/rainy-store/',
    icon: Store,
  },
];

const focus = 'focus-visible:outline-2 focus-visible:outline-indigo-500';

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-5 pb-16 pt-14 sm:px-8 sm:pt-16 lg:pt-28">
        <header className="mb-7 border-b border-slate-500/30 pb-5 sm:mb-9 sm:pb-7">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white sm:text-5xl">
            互动项目
          </h1>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-6 lg:gap-10">
          <section aria-labelledby="animation-heading">
            <h2 id="animation-heading" className="mb-3 text-sm font-bold text-slate-700 dark:text-slate-200">
              2D 动画
            </h2>
            <a
              href="/pelican-cycle"
              className={`group isolate flex flex-col overflow-hidden rounded-2xl border border-[#286e63]/35 bg-[#f3f4e8] text-[#173e37] transition-colors hover:bg-[#e9efdc] focus-visible:outline-offset-4 dark:border-[#78ad91]/45 dark:bg-[#162c25] dark:text-[#e5f3e6] dark:hover:bg-[#203e32] ${focus}`}
            >
              <span aria-hidden="true" className="relative grid h-36 place-items-center overflow-hidden bg-[#acd8c4] text-[#21564e] dark:bg-[#315f53] dark:text-[#e9f3df] sm:h-44 md:h-51">
                <span className="absolute top-5 right-[17%] size-16 rounded-full bg-[#f7e4a9] dark:bg-[#c4ad71]" />
                <span className="absolute inset-x-0 top-3/5 bottom-0 bg-[#73b8a5] dark:bg-[#466f62]" />
                <span className="absolute -inset-x-6 top-[73%] h-32 -rotate-6 rounded-[50%] bg-[#efebd4] dark:bg-[#274a40]" />
                <Bike className="relative size-18 transition-transform duration-300 motion-safe:group-hover:translate-x-2 sm:size-21" strokeWidth={1.45} />
              </span>
              <span className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
                <span>
                  <span className="block text-xl font-black sm:text-2xl">鹈鹕骑行</span>
                  <span className="mt-1 block text-sm leading-relaxed">沿着海岸骑一段，按响车铃或切换日落。</span>
                </span>
                <ArrowRight aria-hidden className="size-5 shrink-0" />
              </span>
            </a>
          </section>

          <section aria-labelledby="scenes-heading">
            <h2 id="scenes-heading" className="mb-3 text-sm font-bold text-slate-700 dark:text-slate-200">
              3D 场景
            </h2>
            <ul className="divide-y divide-slate-500/25 overflow-hidden rounded-2xl border border-slate-500/30 bg-white/65 dark:bg-[#172722]">
              {scenes.map(({ title, description, href, icon: Icon }) => (
                <li key={href}>
                  <a href={href} className={`flex min-h-20 items-center gap-3 px-3 py-3 text-slate-900 transition-colors hover:bg-indigo-500/10 focus-visible:-outline-offset-4 dark:text-white sm:gap-4 sm:px-4 ${focus}`}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                      <Icon aria-hidden className="size-5" strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{title}</span>
                      <span className="mt-1 block text-sm leading-snug text-slate-700 dark:text-slate-200">{description}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-4 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
