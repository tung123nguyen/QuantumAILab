import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { ArrowRight, Sparkle, QuantumMark } from "@/components/icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] max-w-[120vw] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[120px] animate-glow" />
        <div className="absolute left-[15%] top-[30%] h-[300px] w-[300px] rounded-full bg-brand-500/15 blur-[100px]" />
        <div className="absolute right-[10%] top-[10%] h-[260px] w-[260px] rounded-full bg-cyan-500/10 blur-[90px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Badge className="mx-auto">
              <Sparkle className="size-3.5" />
              Giới thiệu QuantumCore v2 — điện toán lượng tử cho AI
            </Badge>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-gradient">Trí tuệ nhân tạo</span>
              <br />
              tại biên giới{" "}
              <span className="text-gradient-blue">lượng tử</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/60 sm:text-lg">
              Quantum AI Lab xây dựng mô hình, hạ tầng và công cụ nghiên cứu kết
              hợp điện toán lượng tử với học máy — mở ra thế hệ trí tuệ nhân tạo
              nhanh hơn, sâu hơn và an toàn hơn.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="#research" size="lg" className="w-full sm:w-auto">
                Khám phá nghiên cứu
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink
                href="#contact"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Đặt lịch demo
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-white/35">
              Tin dùng bởi các nhóm nghiên cứu hàng đầu
            </p>
          </Reveal>
        </div>

        {/* Hero visual */}
        <Reveal delay={360} className="mt-16 sm:mt-20">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-brand-400/40 via-brand-500/10 to-transparent" />
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#070a14]/80 p-2 shadow-2xl shadow-brand-900/40">
        <div className="rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.02] to-transparent">
          {/* Window chrome */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
            <span className="size-3 rounded-full bg-white/15" />
            <span className="size-3 rounded-full bg-white/15" />
            <span className="size-3 rounded-full bg-white/15" />
            <div className="ml-3 flex items-center gap-2 rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/40">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              lab.quantum-ai.dev / runtime
            </div>
          </div>

          {/* Panel grid */}
          <div className="grid gap-4 p-5 sm:grid-cols-3">
            <div className="flex flex-col gap-4 sm:col-span-2">
              <div className="relative grid h-56 place-items-center overflow-hidden rounded-xl border border-white/[0.06] bg-grid">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/15 via-transparent to-cyan-500/10" />
                <div className="relative grid size-40 place-items-center">
                  <div className="absolute size-40 animate-[spin_18s_linear_infinite] rounded-full border border-brand-400/20" />
                  <div className="absolute size-28 animate-[spin_12s_linear_infinite_reverse] rounded-full border border-brand-300/25" />
                  <div className="absolute size-16 animate-[spin_8s_linear_infinite] rounded-full border border-cyan-300/30" />
                  <QuantumMark className="size-12 text-brand-300 drop-shadow-[0_0_12px_rgba(96,165,250,0.6)]" />
                </div>
                <span className="absolute bottom-3 left-3 font-mono text-[11px] text-white/40">
                  qubit_state · coherence 99.2%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { k: "Qubits", v: "1,024" },
                  { k: "Độ chính xác", v: "99.4%" },
                  { k: "Độ trễ", v: "12ms" },
                ].map((s) => (
                  <div
                    key={s.k}
                    className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                  >
                    <div className="font-mono text-lg font-semibold text-white">
                      {s.v}
                    </div>
                    <div className="text-xs text-white/45">{s.k}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="text-xs font-medium uppercase tracking-wide text-white/40">
                Pipeline huấn luyện
              </div>
              {[
                { name: "Mã hóa lượng tử", pct: 100, done: true },
                { name: "Tối ưu biến phân", pct: 82, done: false },
                { name: "Hiệu chỉnh cổ điển", pct: 64, done: false },
                { name: "Đánh giá mô hình", pct: 38, done: false },
              ].map((row) => (
                <div key={row.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-white/65">
                    <span>{row.name}</span>
                    <span className="font-mono text-white/40">{row.pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-400"
                      style={{ width: `${row.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
