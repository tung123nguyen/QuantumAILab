import { Reveal } from "@/components/reveal";

const stats = [
  { value: "1,024", label: "Qubit logic ổn định" },
  { value: "10⁶×", label: "Tăng tốc tối ưu hóa" },
  { value: "47", label: "Bài báo được công bố" },
  { value: "99.4%", label: "Độ chính xác cổng" },
];

export function Stats() {
  return (
    <section className="relative py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-brand-500/[0.07] to-transparent p-8 sm:p-12">
          <div className="pointer-events-none absolute inset-0 bg-dots opacity-40 mask-radial" />
          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className="text-center">
                <div className="text-3xl font-semibold tracking-tight text-gradient sm:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-white/55">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
