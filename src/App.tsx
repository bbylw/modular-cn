import { useEffect, useState } from "react";

const NAV = [
  { label: "快速开始", href: "#quickstart" },
  { label: "核心组件", href: "#components" },
  { label: "参与贡献", href: "#contribute" },
  { label: "社区", href: "#community" },
];

const COMPONENTS = [
  {
    tag: "/Mojo",
    title: "Mojo 编译器",
    desc: "基于 MLIR 的编译器基础设施，2026 年 8 月起开放源码。",
    href: "https://github.com/modular/modular/tree/main/Mojo",
    accent: "from-[#ff3b30]/20 to-transparent",
    dot: "bg-[#ff3b30]",
  },
  {
    tag: "/Mojo/stdlib",
    title: "Mojo 标准库",
    desc: "集合、算法、SIMD、并行原语等，开箱即用的高性能标准库。",
    href: "https://github.com/modular/modular/tree/main/Mojo/stdlib",
    accent: "from-[#ff6b35]/20 to-transparent",
    dot: "bg-[#ff6b35]",
  },
  {
    tag: "/max/mojo/max/gpu",
    title: "MAX GPU 编程",
    desc: "用 Mojo 直接编写 GPU 程序的高层抽象，2025 年 5 月起开放源码。",
    href: "https://github.com/modular/modular/tree/main/max/mojo/max/gpu",
    accent: "from-[#00d9ff]/20 to-transparent",
    dot: "bg-[#00d9ff]",
  },
  {
    tag: "/max/kernels",
    title: "MAX 加速库",
    desc: "为 AI 计算优化的 Mojo 计算内核，支撑推理与训练的高吞吐执行。",
    href: "https://github.com/modular/modular/tree/main/max/kernels",
    accent: "from-[#7c3aed]/20 to-transparent",
    dot: "bg-[#7c3aed]",
  },
  {
    tag: "/GraphCompiler",
    title: "MAX 图编译器",
    desc: "把模型计算图编译为高效执行计划，完成算子融合与内存规划。",
    href: "https://github.com/modular/modular/tree/main/GraphCompiler",
    accent: "from-emerald-400/20 to-transparent",
    dot: "bg-emerald-400",
  },
  {
    tag: "/MLRT",
    title: "MAX 运行时",
    desc: "面向异构硬件的低延迟运行时，负责执行图编译器产出的计划。",
    href: "https://github.com/modular/modular/tree/main/MLRT",
    accent: "from-sky-400/20 to-transparent",
    dot: "bg-sky-400",
  },
  {
    tag: "/max/driver",
    title: "MAX 驱动",
    desc: "统一管理设备与内核调度，屏蔽不同加速硬件的差异。",
    href: "https://github.com/modular/modular/tree/main/max/driver",
    accent: "from-indigo-400/20 to-transparent",
    dot: "bg-indigo-400",
  },
  {
    tag: "/max/python/max",
    title: "MAX AI 框架",
    desc: "用 Python 编写模型，2025 年 11 月起开放源码。",
    href: "https://github.com/modular/modular/tree/main/max/python/max",
    accent: "from-amber-400/20 to-transparent",
    dot: "bg-amber-400",
  },
  {
    tag: "/max/python/max/serve",
    title: "MAX 推理服务",
    desc: "兼容 OpenAI 的接口端点，轻松将模型暴露为生产级服务。",
    href: "https://github.com/modular/modular/tree/main/max/python/max/serve",
    accent: "from-teal-400/20 to-transparent",
    dot: "bg-teal-400",
  },
];

const COMMUNITY = [
  {
    title: "社区页面",
    desc: "社区渠道、活动与资源的总入口",
    href: "https://www.modular.com/open-source/community",
    cta: "打开社区页面",
    color: "bg-white text-zinc-900",
    icon: "🌐",
  },
  {
    title: "Discord",
    desc: "实时讨论、求助与分享",
    href: "https://discord.gg/modular",
    cta: "加入 Discord",
    color: "bg-[#5865F2] text-white",
    icon: "💬",
  },
  {
    title: "论坛",
    desc: "深度话题与长文讨论",
    href: "https://forum.modular.com/",
    cta: "访问论坛",
    color: "bg-zinc-800 text-white",
    icon: "💬",
  },
  {
    title: "聚会小组",
    desc: "线下 Meetup，与同城开发者见面",
    href: "https://www.meetup.com/modular-meetup-group/",
    cta: "查看聚会",
    color: "bg-[#ff3b30] text-white",
    icon: "📅",
  },
  {
    title: "社区会议",
    desc: "定期社区通话，了解路线图",
    href: "https://modul.ar/community-meeting-doc",
    cta: "社区通话文档",
    color: "bg-[#7c3aed] text-white",
    icon: "🎦",
  },
  {
    title: "YouTube",
    desc: "会议录像、教程与发布会",
    href: "https://www.youtube.com/@modularinc",
    cta: "订阅频道",
    color: "bg-[#ff0000] text-white",
    icon: "📺",
  },
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050508] text-zinc-100 selection:bg-[#ff3b30]/30">
      {/* Top announcement */}
      <div className="relative z-50 w-full bg-[#ff3b30] text-white text-[12px] sm:text-[13px] font-medium">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-2 flex items-center justify-center gap-2 text-center">
          <span className="hidden sm:inline-flex items-center gap-1.5 bg-white text-[#ff3b30] px-2 py-0.5 rounded-full text-[11px] font-black tracking-widest">NEW</span>
          <span>Mojo 编译器已开源 · Mojo 1.3 与 MAX 26.8 已发布</span>
          <a href="https://github.com/modular/modular" target="_blank" rel="noreferrer" className="hidden sm:inline-flex underline underline-offset-4 hover:opacity-80 ml-2">GitHub</a>
        </div>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${scrolled ? "bg-[#050508]/80 border-white/10" : "bg-transparent border-transparent"}`}>
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 h-[64px] flex items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff3b30] to-[#ff6b35] grid place-items-center font-black text-white text-[14px] leading-none">M</div>
            <div className="leading-none">
              <div className="font-black tracking-tight text-[18px] flex items-baseline gap-1">
                MODULAR <span className="font-medium text-zinc-400 text-[11px] tracking-[0.18em]">平台</span>
              </div>
              <div className="text-[10px] tracking-[0.16em] text-zinc-500 font-bold -mt-0.5">MAX · MOJO</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.06] border border-white/10 rounded-full p-1">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} className="px-4 py-1.5 rounded-full text-[13px] font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition">
                {n.label}
              </a>
            ))}
            <span className="w-px h-5 bg-white/10 mx-1" />
            <a href="https://max.modular.com/" target="_blank" rel="noreferrer" className="px-3 py-1.5 text-[12px] font-semibold text-zinc-400 hover:text-white">MAX 文档</a>
            <a href="https://mojolang.org/docs/" target="_blank" rel="noreferrer" className="px-3 py-1.5 text-[12px] font-semibold text-zinc-400 hover:text-white">Mojo 文档</a>
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <a href="https://github.com/modular/modular" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white text-zinc-900 px-4 py-2 text-[13px] font-bold hover:bg-zinc-100 transition">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden><path d="M8 .25a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.35c-2.03.44-2.46-.82-2.46-.82-.33-.84-.81-1.06-.81-1.06-.66-.45.05-.44.05-.44.73.05 1.11.75 1.11.75.65 1.12 1.71.8 2.13.61.07-.47.26-.8.47-.98-1.64-.19-3.37-.82-3.37-3.65 0-.81.29-1.47.76-1.99-.08-.19-.33-.94.07-1.95 0 0 .62-.2 2.03.76a7.1 7.1 0 0 1 3.7 0c1.41-.96 2.03-.76 2.03-.76.4 1.01.15 1.76.07 1.95.47.52.76 1.18.76 1.99 0 2.84-1.73 3.46-3.38 3.64.27.23.5.68.5 1.37l-.01 2.03c0 .21.15.46.55.38A8 8 0 0 0 8 .25Z"/></svg>
              GitHub
              <span className="bg-zinc-900 text-white text-[11px] px-1.5 py-0.5 rounded-full">开源</span>
            </a>
            <a href="#quickstart" className="inline-flex items-center rounded-full bg-[#ff3b30] text-white px-5 py-2 text-[13px] font-bold hover:bg-[#e5352b] transition">立即开始</a>
          </div>

          <button onClick={() => setOpen((v) => !v)} className="lg:hidden inline-flex w-10 h-10 rounded-full border border-white/15 bg-white/5 place-items-center justify-center">
            <span className="sr-only">菜单</span>
            <div className="space-y-1.5">
              <span className="block w-4 h-0.5 bg-white" /><span className="block w-4 h-0.5 bg-white" /><span className="block w-4 h-0.5 bg-white" />
            </div>
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-white/10 bg-[#0a0a0f] px-4 py-4 space-y-2">
            {NAV.map((n) => (
              <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium">{n.label}</a>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <a href="https://max.modular.com/" target="_blank" rel="noreferrer" className="text-center rounded-full border border-white/15 py-2 text-sm font-bold">MAX 文档</a>
              <a href="https://mojolang.org/docs/" target="_blank" rel="noreferrer" className="text-center rounded-full bg-[#ff3b30] text-white py-2 text-sm font-bold">Mojo 文档</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-[0.6]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#ff3b30]/[0.08] via-transparent to-transparent" />
        <div className="absolute -top-32 -right-32 w-[720px] h-[720px] rounded-full bg-[#ff3b30]/20 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-32 w-[640px] h-[640px] rounded-full bg-[#7c3aed]/20 blur-[120px] pointer-events-none" />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 pt-10 sm:pt-16 pb-8">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10 items-start">
            {/* left copy */}
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur px-3 py-1.5 text-[11px] font-bold tracking-widest">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                平台持续开源中
                <span className="hidden sm:inline text-zinc-400 font-medium tracking-normal">· Mojo 1.3 · MAX 26.8</span>
              </div>

              <h1 className="mt-5 text-[34px] sm:text-[48px] lg:text-[56px] font-black leading-[0.92] tracking-[-0.04em]">
                <span className="block text-white">统一的</span>
                <span className="block bg-gradient-to-r from-[#ff3b30] via-[#ff6b35] to-[#ff8f5a] bg-clip-text text-transparent">AI 开发与部署</span>
                <span className="block text-white">平台</span>
              </h1>

              <p className="mt-4 text-[15px] sm:text-[16px] leading-7 text-zinc-300 max-w-[60ch]">
                本仓库托管 <span className="text-white font-bold">Modular 平台</span> 的开源组件，包含
                <span className="inline-flex items-center gap-1 mx-1 px-1.5 py-0.5 rounded bg-[#00d9ff]/15 border border-[#00d9ff]/20 text-[#00d9ff] text-[12px] font-black tracking-widest">MAX 框架 🧑‍🚀</span>
                与
                <span className="inline-flex items-center gap-1 mx-1 px-1.5 py-0.5 rounded bg-[#ff3b30]/15 border border-[#ff3b30]/20 text-[#ffb4a8] text-[12px] font-black tracking-widest">Mojo 语言 🔥</span>
                —— 从内核到云端，一套栈打通模型开发、Agent 负载与高性能推理。
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://max.modular.com/get-started" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-white text-zinc-900 px-6 py-3 text-[14px] font-black hover:bg-zinc-100 transition">
                  部署 MAX 模型
                </a>
                <a href="https://mojolang.org/docs/manual/quickstart/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur px-6 py-3 text-[14px] font-bold hover:bg-white/10 transition">
                  <span className="w-2 h-2 rounded-full bg-[#ff3b30]" /> Mojo 快速入门
                </a>
                <a href="https://github.com/modular/modular" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/10 px-5 py-3 text-[13px] font-semibold text-zinc-300 hover:text-white">
                  查看仓库
                </a>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 max-w-[520px]">
                {[
                  { k: "多模态", v: "文本 · 视觉 · 音频" },
                  { k: "高性能", v: "MAX 加速内核" },
                  { k: "兼容", v: "OpenAI 接口" },
                ].map((s) => (
                  <div key={s.k} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                    <div className="text-[11px] tracking-widest font-black text-zinc-400">{s.k}</div>
                    <div className="text-[13px] font-bold text-white leading-tight mt-1">{s.v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-[12px] text-zinc-400">
                <span className="inline-flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> 活跃维护</span>
                <span className="w-px h-3 bg-white/15" />
                <span>Mojo：Apache-2.0 + LLVM 例外</span>
                <span className="w-px h-3 bg-white/15" />
                <span>社区驱动</span>
              </div>
            </div>

            {/* right visual */}
            <div className="relative">
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-3 sm:p-4 shadow-[0_20px_80px_rgba(0,0,0,0.6)] backdrop-blur">
                <div className="rounded-[20px] overflow-hidden border border-white/10 bg-[#0a0a0f]">
                  <div className="h-9 flex items-center justify-between px-4 border-b border-white/10 bg-white/[0.03]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-[#ff5f56]" /><span className="w-3 h-3 rounded-full bg-[#ffbd2e]" /><span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                    </div>
                    <div className="text-[11px] font-mono text-zinc-400">terminal · max serve</div>
                    <div className="hidden sm:flex items-center gap-1 text-[10px] font-bold tracking-widest text-zinc-500"><span className="w-2 h-2 rounded-full bg-emerald-400" /> 运行中</div>
                  </div>
                  <div className="grid sm:grid-cols-[1.1fr_0.9fr] gap-0">
                    <pre className="p-4 sm:p-5 text-[12px] leading-5 font-mono overflow-auto">
                      <code className="text-zinc-300">
                        <span className="text-zinc-500"># 安装 MAX 并启动兼容 OpenAI 的服务</span>
                        {"\n"}
                        <span className="text-[#ff7a6b]">uv</span> add <span className="text-[#00d9ff]">"max[all]"</span>
                        {"\n"}
                        <span className="text-[#ff7a6b]">max</span> serve --model <span className="text-[#00d9ff]">Qwen/Qwen3.8-27B</span>
                        {"\n\n"}
                        <span className="text-zinc-500"># openai.OpenAI(base_url="http://localhost:8000/v1")</span>
                        {"\n"}
                        <span className="text-zinc-500"># 也可在本仓库中直接运行</span>
                        {"\n"}
                        <span className="text-[#ff7a6b]">./bazelw</span> run //Mojo:mojo -- Mojo/examples/hello.mojo
                      </code>
                    </pre>
                    <div className="border-t sm:border-t-0 sm:border-l border-white/10 bg-gradient-to-b from-[#ff3b30]/10 to-transparent p-4">
                      <div className="text-[11px] tracking-widest font-black text-[#ffb4a8]">MOJO 亮点</div>
                      <div className="mt-1 font-mono text-[12px] leading-5 text-zinc-200">
                        <span className="text-[#ff7a6b]">def</span> matmul<span className="text-zinc-500">(a: Tensor, b: Tensor) -&gt; Tensor</span>:
                        <br />
                        <span className="text-zinc-500">  # 零成本抽象 · 自动向量化</span>
                        <br />
                        <span className="text-[#ff7a6b]">  return</span> a * b
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <div className="rounded-xl bg-white text-zinc-900 p-3">
                          <div className="text-[10px] tracking-widest font-black text-zinc-500">MOJO</div>
                          <div className="text-[18px] font-black">1.3</div>
                          <div className="text-[11px] text-zinc-500">最新稳定版</div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                          <div className="text-[10px] tracking-widest font-black text-zinc-400">MAX</div>
                          <div className="text-[18px] font-black text-white">26.8</div>
                          <div className="text-[11px] text-zinc-400">最新稳定版</div>
                        </div>
                      </div>
                      <a href="https://mojolang.org/install/" target="_blank" rel="noreferrer" className="mt-3 inline-flex w-full justify-center rounded-full bg-[#ff3b30] text-white py-2 text-[12px] font-black">安装 Mojo</a>
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-white/10 flex flex-wrap gap-2 bg-white/[0.02]">
                    {[
                      "/Mojo",
                      "/Mojo/stdlib",
                      "/max/kernels",
                      "/GraphCompiler",
                      "/MLRT",
                      "/max/python/max/serve",
                    ].map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-mono text-zinc-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500 px-1">
                <span className="font-mono">modular.com · mojolang.org · max.modular.com</span>
                <span className="hidden sm:inline-flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-white/40" /> 源码来自官方仓库</span>
              </div>
              <div className="absolute -z-10 -bottom-6 -right-6 w-[320px] h-[160px] rounded-[24px] bg-gradient-to-br from-[#ff3b30] to-[#7c3aed] opacity-20 blur-[1px]" />
            </div>
          </div>

          {/* banner strip imitation */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img src="https://modular-assets.s3.us-east-1.amazonaws.com/images/modular-banner-github.png" alt="Modular banner" className="hidden sm:block h-8 rounded-lg object-cover border border-white/10" />
              <div className="text-[13px] leading-5">
                <div className="font-bold text-white">
                  关于 Modular · MAX 文档 · Mojo 文档 · 贡献指南
                </div>
                <div className="text-zinc-400 text-[12px]">统一平台 · 持续开源 · 社区共建</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://www.modular.com/" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 bg-white text-zinc-900 px-4 py-2 text-xs font-bold">关于 Modular</a>
              <a href="https://github.com/modular/modular/blob/main/CONTRIBUTING.md" target="_blank" rel="noreferrer" className="rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs font-bold hover:bg-white/15">贡献指南</a>
            </div>
          </div>
        </div>
      </section>

      {/* QUICKSTART */}
      <section id="quickstart" className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] font-black text-[#ff8f5a]">QUICK START · 快速开始</div>
            <h2 className="mt-2 text-[28px] sm:text-[36px] font-black tracking-tight leading-none">两条路径，<span className="text-zinc-500">即刻上手</span></h2>
            <p className="mt-3 text-[14px] leading-6 text-zinc-400 max-w-[60ch]">无论你想部署大模型，还是想用 Mojo 编写高性能代码，这里都有最短路径。</p>
          </div>
          <a href="https://github.com/modular/modular" target="_blank" rel="noreferrer" className="hidden sm:inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold">查看全部文档</a>
        </div>

        <div className="mt-6 grid lg:grid-cols-2 gap-5">
          {/* MAX */}
          <div className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-[#00d9ff]/[0.08] to-white/[0.03] p-6 sm:p-7">
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#00d9ff]/20 blur-[50px] group-hover:bg-[#00d9ff]/30 transition" />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#00d9ff] text-zinc-900 grid place-items-center font-black">🧑‍🚀</div>
                <span className="px-2.5 py-1 rounded-full bg-white text-zinc-900 text-[11px] font-black tracking-widest">MAX 框架</span>
              </div>
              <h3 className="mt-4 text-[20px] font-black tracking-tight">通过 MAX 部署模型</h3>
              <p className="mt-2 text-[13px] leading-6 text-zinc-300">生产级推理栈，兼容 OpenAI 接口，支持文本、视觉与多模态流水线。</p>
              <div className="mt-4 rounded-xl bg-[#0a0a0f] border border-white/10 p-3 font-mono text-[12px] leading-5 overflow-auto">
                <div className="text-zinc-500"># 创建环境并安装 MAX</div>
                <div className="text-zinc-200">uv init max-quickstart &amp;&amp; cd max-quickstart</div>
                <div className="text-zinc-200">uv add "max[all]"</div>
                <div className="text-zinc-500 mt-2"># 启动服务</div>
                <div className="text-zinc-200">max serve --model Qwen/Qwen3.8-27B</div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="https://max.modular.com/get-started" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-white text-zinc-900 px-5 py-2.5 text-[13px] font-black">MAX 快速入门</a>
                <a href="https://max.modular.com/" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-[13px] font-bold">MAX 文档</a>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-mono">
                <span className="px-2 py-1 rounded bg-white/10 border border-white/10">/max/kernels</span>
                <span className="px-2 py-1 rounded bg-white/10 border border-white/10">/max/python/max/serve</span>
                <span className="px-2 py-1 rounded bg-white/10 border border-white/10">/max/python/max/pipelines</span>
              </div>
            </div>
          </div>

          {/* Mojo */}
          <div className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-b from-[#ff3b30]/[0.10] to-white/[0.03] p-6 sm:p-7">
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#ff3b30]/20 blur-[50px] group-hover:bg-[#ff3b30]/30 transition" />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#ff3b30] text-white grid place-items-center font-black">🔥</div>
                <span className="px-2.5 py-1 rounded-full bg-[#ff3b30] text-white text-[11px] font-black tracking-widest">Mojo 语言</span>
              </div>
              <h3 className="mt-4 text-[20px] font-black tracking-tight">用 Mojo 编写高性能代码</h3>
              <p className="mt-2 text-[13px] leading-6 text-zinc-300">Python 兼容语法 + 系统级性能，自动并行与向量化，适合 AI 内核与计算密集任务。</p>
              <div className="mt-4 rounded-xl bg-[#0a0a0f] border border-white/10 p-3 font-mono text-[12px] leading-5 overflow-auto">
                <div className="text-zinc-500"># 创建环境并安装 Mojo</div>
                <div className="text-zinc-200">uv init hello-world &amp;&amp; cd hello-world</div>
                <div className="text-zinc-200">uv add mojo</div>
                <div className="text-zinc-500 mt-2"># 运行</div>
                <div className="text-zinc-200">mojo hello.mojo</div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="https://mojolang.org/docs/manual/quickstart/" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-[#ff3b30] text-white px-5 py-2.5 text-[13px] font-black">Mojo 快速入门</a>
                <a href="https://mojolang.org/docs/" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-[13px] font-bold">Mojo 文档</a>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-mono">
                <span className="px-2 py-1 rounded bg-white/10 border border-white/10">/Mojo</span>
                <span className="px-2 py-1 rounded bg-white/10 border border-white/10">/Mojo/stdlib</span>
                <span className="px-2 py-1 rounded bg-white/10 border border-white/10">/Mojo/examples</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 flex flex-wrap items-center gap-3 text-[12px]">
          <span className="font-bold text-zinc-300">在仓库内试用</span>
          <code className="font-mono text-zinc-400 overflow-auto">./bazelw run //Mojo:mojo -- Mojo/examples/hello.mojo</code>
          <span className="text-zinc-500">需要 Bazel 与对应工具链</span>
        </div>
      </section>

      {/* COMPONENTS */}
      <section id="components" className="mx-auto max-w-[1280px] px-4 sm:px-6 pb-10">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-4 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.18em] font-black text-zinc-400">REPOSITORY MAP · 关于本仓库</div>
              <h2 className="mt-2 text-[26px] sm:text-[32px] font-black tracking-tight">主要组件一览</h2>
              <p className="mt-2 text-[13px] leading-6 text-zinc-400 max-w-[70ch]">我们正在持续将 Modular 平台的更多部分开源，你可以在这里找到目前已开放源码的全部内容。点击卡片直达对应目录。</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-zinc-500">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> 持续开源 · 欢迎关注更新
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPONENTS.map((c) => (
              <a key={c.tag} href={c.href} target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5 hover:border-white/20 hover:from-white/[0.08] transition">
                <div className={`absolute inset-0 bg-gradient-to-b ${c.accent} opacity-60 pointer-events-none`} />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest text-zinc-300">
                      <span className={`w-2 h-2 rounded-full ${c.dot}`} /> {c.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[16px] font-black tracking-tight text-white">{c.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-zinc-400 group-hover:text-zinc-300">{c.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-white">
                    查看目录
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0f] p-5">
              <div className="text-[11px] tracking-widest font-black text-zinc-400">目录速览</div>
              <div className="mt-3 font-mono text-[12px] leading-6 text-zinc-300">
                <div><span className="text-zinc-500">modular/</span> Mojo <span className="text-zinc-500">— Mojo 编译器</span></div>
                <div><span className="text-zinc-500">modular/</span> Mojo/stdlib <span className="text-zinc-500">— 标准库</span></div>
                <div><span className="text-zinc-500">modular/</span> max/mojo/max/gpu <span className="text-zinc-500">— GPU 编程</span></div>
                <div><span className="text-zinc-500">modular/</span> max/kernels <span className="text-zinc-500">— 加速库</span></div>
                <div><span className="text-zinc-500">modular/</span> GraphCompiler · MLRT · max/driver <span className="text-zinc-500">— 编译器 · 运行时 · 驱动</span></div>
                <div><span className="text-zinc-500">modular/</span> max/python/max <span className="text-zinc-500">— AI 框架 · 流水线 · 推理服务</span></div>
                <div><span className="text-zinc-500">modular/</span> max/examples + Mojo/examples <span className="text-zinc-500">— 示例</span></div>
              </div>
            </div>
            <div className="rounded-2xl border border-[#ff3b30]/20 bg-gradient-to-br from-[#ff3b30]/15 to-[#7c3aed]/15 p-5">
              <div className="text-[12px] font-black tracking-widest text-[#ffb4a8]">开源进展</div>
              <p className="mt-2 text-[13px] leading-6 text-zinc-200">Mojo 编译器已于 2026 年 8 月开源，MAX 的图编译器、运行时与驱动也已开放源码。更多组件将陆续发布，敬请关注 Release 与路线图。</p>
              <a href="https://github.com/modular/modular" target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-white text-zinc-900 px-4 py-2 text-xs font-black">在 GitHub 上关注更新</a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTRIBUTE */}
      <section id="contribute" className="mx-auto max-w-[1280px] px-4 sm:px-6 pb-10">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6">
          <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 sm:p-7">
            <div className="text-[11px] tracking-[0.18em] font-black text-[#00d9ff]">CONTRIBUTE · 参与贡献</div>
            <h2 className="mt-2 text-[26px] font-black tracking-tight">一起塑造下一代 AI 栈</h2>
            <p className="mt-3 text-[13px] leading-6 text-zinc-400">我们同时接受对 Mojo 与 MAX 的贡献，包括标准库、加速库、模型架构、代码示例与文档。不同领域接受的改动范围，请参阅各自的贡献领域说明。</p>

            <div className="mt-6 space-y-3">
              {[
                { n: "01", t: "阅读贡献指南", d: "Mojo 与 MAX 各有独立的贡献指南、行为准则与提交流程。", href: "https://mojolang.org/community/contributing/" },
                { n: "02", t: "查看贡献领域", d: "了解各领域接受哪些改动，挑选你擅长的方向。", href: "https://mojolang.org/community/contributing/contribution-areas/" },
                { n: "03", t: "提交 PR / Issue", d: "提交 Bug 报告或 PR，参与 Code Review 与社区讨论。", href: "https://github.com/modular/modular/issues/new/choose" },
              ].map((s) => (
                <a key={s.n} href={s.href} target="_blank" rel="noreferrer" className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 hover:bg-white/[0.06] transition">
                  <div className="w-9 h-9 shrink-0 rounded-xl bg-white text-zinc-900 grid place-items-center font-black text-sm">{s.n}</div>
                  <div>
                    <div className="text-[14px] font-black text-white">{s.t}</div>
                    <div className="text-[12px] leading-5 text-zinc-400 mt-1">{s.d}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <a href="https://github.com/modular/modular/tree/main/max/docs" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-bold">MAX 开发者文档</a>
              <a href="https://github.com/modular/modular/tree/main/Mojo/stdlib/docs" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-bold">Mojo stdlib 文档</a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[24px] border border-white/10 bg-[#0a0a0f] p-6">
              <h3 className="text-[14px] font-black tracking-widest">许可证</h3>
              <div className="mt-4 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <div className="text-[11px] tracking-widest font-black text-zinc-400">Mojo 授权</div>
                  <div className="mt-1 text-[14px] font-black text-white">Apache-2.0 + LLVM 例外</div>
                  <p className="mt-2 text-[12px] leading-5 text-zinc-400">Mojo 及其贡献内容基于 Apache License v2.0（附加 LLVM 例外条款）授权。</p>
                  <a href="https://github.com/modular/modular/blob/main/Licenses/APACHE_LICENSE" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-bold text-[#00d9ff] hover:underline">查看 APACHE_LICENSE</a>
                </div>
                <div className="rounded-2xl border border-[#ff3b30]/20 bg-[#ff3b30]/10 p-4">
                  <div className="text-[11px] tracking-widest font-black text-[#ffb4a8]">MAX 授权</div>
                  <div className="mt-1 text-[14px] font-black text-white">MAX License</div>
                  <p className="mt-2 text-[12px] leading-5 text-zinc-300">MAX 的部分源码与二进制分发包基于 MAX License，其余源码基于 Apache-2.0 with LLVM Exception。</p>
                  <a href="https://github.com/modular/modular/blob/main/Licenses/MAX_LICENSE" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-bold text-white hover:underline">查看 MAX_LICENSE</a>
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-[12px] leading-5 text-amber-100">
                <span className="font-black">第三方许可证提醒：</span> 你有完全的责任去核查并确认所下载相关软件与库的第三方（例如 Hugging Face）许可证情况。
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6">
              <div className="flex items-center gap-2 text-[11px] tracking-widest font-black text-zinc-400">BUG REPORT · 缺陷反馈</div>
              <p className="mt-2 text-[13px] leading-6 text-zinc-300">发现了 Bug？欢迎提交 Issue，帮助我们让平台更稳定。</p>
              <a href="https://github.com/modular/modular/issues/new/choose" target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-[#ff3b30] text-white px-5 py-2.5 text-sm font-black">提交 Issue</a>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section id="community" className="mx-auto max-w-[1280px] px-4 sm:px-6 pb-10">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.02] p-4 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] tracking-[0.18em] font-black text-[#7c3aed]">COMMUNITY · 社区与活动</div>
              <h2 className="mt-2 text-[26px] sm:text-[32px] font-black tracking-tight">加入全球开发者社区</h2>
              <p className="mt-2 text-[13px] leading-6 text-zinc-400">参与方式有很多，从社区成员那里获取帮助、收听社区会议，或加入本地线下聚会。</p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-full bg-white text-zinc-900 text-xs font-black">Meetup · Discord · YouTube</span>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMMUNITY.map((c) => (
              <a key={c.title} href={c.href} target="_blank" rel="noreferrer" className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:bg-white/[0.06] hover:border-white/15 transition flex flex-col">
                <div className={`w-10 h-10 rounded-xl ${c.color} grid place-items-center text-[18px]`}>{c.icon}</div>
                <div className="mt-3 text-[15px] font-black text-white">{c.title}</div>
                <div className="text-[12px] leading-5 text-zinc-400 mt-1 flex-1">{c.desc}</div>
                <div className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-white">{c.cta}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-white/10 bg-[#050508]">
        <div className="mx-auto max-w-[1280px] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 pt-10 sm:pt-12 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:gap-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 lg:w-8 lg:h-8 rounded-lg bg-gradient-to-br from-[#ff3b30] to-[#ff6b35] grid place-items-center font-black text-white text-sm">M</div>
                <span className="font-black tracking-tight text-[16px] lg:text-[15px]">MODULAR</span>
                <span className="text-[11px] tracking-widest font-bold text-zinc-500">平台</span>
              </div>
              <p className="mt-4 lg:mt-3 text-[13px] lg:text-[12px] leading-6 text-zinc-400 max-w-[46ch] lg:max-w-[36ch]">本页内容整理自 Modular 官方仓库与文档，仅作社区学习与导航之用。官方内容以仓库与官方文档为准。</p>
              <div className="mt-5 lg:mt-4 flex items-center gap-2.5 lg:gap-2">
                <a href="https://github.com/modular/modular" target="_blank" rel="noreferrer" aria-label="GitHub 仓库" className="w-11 h-11 lg:w-8 lg:h-8 rounded-full border border-white/10 bg-white/5 grid place-items-center text-[15px] lg:text-[13px] hover:bg-white/10 active:bg-white/15 transition">☆</a>
                <a href="https://discord.gg/modular" target="_blank" rel="noreferrer" aria-label="Discord" className="w-11 h-11 lg:w-8 lg:h-8 rounded-full border border-white/10 bg-white/5 grid place-items-center text-[15px] lg:text-[13px] hover:bg-white/10 active:bg-white/15 transition">💬</a>
                <a href="https://www.youtube.com/@modularinc" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-11 h-11 lg:w-8 lg:h-8 rounded-full border border-white/10 bg-white/5 grid place-items-center text-[15px] lg:text-[13px] hover:bg-white/10 active:bg-white/15 transition">▶︎</a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:contents">
              <nav aria-label="快速导航">
                <div className="text-[11px] tracking-widest font-black text-zinc-400">快速导航</div>
                <ul className="mt-2 lg:mt-3 divide-y divide-white/[0.06] lg:divide-y-0 lg:space-y-2 text-[13px] leading-6 text-zinc-300">
                  <li><a href="#quickstart" className="flex min-h-11 lg:min-h-0 items-center hover:text-white">快速开始</a></li>
                  <li><a href="#components" className="flex min-h-11 lg:min-h-0 items-center hover:text-white">核心组件</a></li>
                  <li><a href="#contribute" className="flex min-h-11 lg:min-h-0 items-center hover:text-white">参与贡献</a></li>
                  <li><a href="#community" className="flex min-h-11 lg:min-h-0 items-center hover:text-white">社区与活动</a></li>
                </ul>
              </nav>
              <nav aria-label="官方链接">
                <div className="text-[11px] tracking-widest font-black text-zinc-400">官方链接</div>
                <ul className="mt-2 lg:mt-3 divide-y divide-white/[0.06] lg:divide-y-0 lg:space-y-2 text-[13px] leading-6 text-zinc-300">
                  <li><a href="https://www.modular.com/" target="_blank" rel="noreferrer" className="flex min-h-11 lg:min-h-0 items-center hover:text-white">关于 Modular</a></li>
                  <li><a href="https://max.modular.com/" target="_blank" rel="noreferrer" className="flex min-h-11 lg:min-h-0 items-center hover:text-white">MAX 文档</a></li>
                  <li><a href="https://mojolang.org/docs/" target="_blank" rel="noreferrer" className="flex min-h-11 lg:min-h-0 items-center hover:text-white">Mojo 文档</a></li>
                  <li><a href="https://github.com/modular/modular" target="_blank" rel="noreferrer" className="flex min-h-11 lg:min-h-0 items-center hover:text-white">GitHub 仓库</a></li>
                </ul>
              </nav>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
              <div className="text-[11px] tracking-widest font-black text-zinc-400">许可证</div>
              <p className="mt-2 text-[12px] leading-5 text-zinc-400">Mojo：Apache-2.0 with LLVM Exception · MAX：MAX License（部分源码与二进制分发包）</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a href="https://github.com/modular/modular/blob/main/Licenses/APACHE_LICENSE" target="_blank" rel="noreferrer" className="inline-flex min-h-11 lg:min-h-0 items-center rounded-full border border-white/10 bg-white/5 px-3.5 lg:border-0 lg:bg-transparent lg:px-0 text-[11px] font-bold text-white lg:underline lg:underline-offset-4">APACHE_LICENSE</a>
                <span className="hidden lg:inline text-zinc-600">·</span>
                <a href="https://github.com/modular/modular/blob/main/Licenses/MAX_LICENSE" target="_blank" rel="noreferrer" className="inline-flex min-h-11 lg:min-h-0 items-center rounded-full border border-white/10 bg-white/5 px-3.5 lg:border-0 lg:bg-transparent lg:px-0 text-[11px] font-bold text-white lg:underline lg:underline-offset-4">MAX_LICENSE</a>
              </div>
              <p className="mt-3 text-[11px] leading-5 text-zinc-500">第三方许可证需自行核查（如 Hugging Face 模型）。</p>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5 lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-3">
            <p className="text-[12px] lg:text-[11px] leading-5 text-zinc-500">© 2026 Modular Inc. 本站由社区维护，非官方项目；原始内容版权归 Modular 所有。</p>
            <p className="mt-3 lg:mt-0 flex flex-wrap items-center gap-2 text-[12px] lg:text-[11px] leading-5 text-zinc-500">
              Built with
              <span className="px-2 py-0.5 rounded-full bg-white text-zinc-900 font-black text-[10px] tracking-widest">React + Vite + Tailwind</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              pnpm
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
