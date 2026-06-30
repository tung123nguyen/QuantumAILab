import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { CircuitPlayground } from "@/components/playground/circuit-playground";
import { Cpu } from "@/components/icons";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Thiết kế mạch lượng tử trực quan và mô phỏng kết quả theo thời gian thực ngay trên trình duyệt — Quantum AI Lab.",
};

export default function PlaygroundPage() {
  return (
    <section className="relative pt-32 pb-24 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-40" />
        <div className="absolute left-1/2 top-0 h-72 w-[44rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <Reveal>
            <Badge>
              <Cpu className="size-3.5" />
              Circuit Playground
            </Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              Thiết kế <span className="text-gradient-blue">mạch lượng tử</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 max-w-xl text-pretty text-white/55">
              Kéo thả các cổng lượng tử lên dây qubit và xem statevector cùng phân
              bố xác suất được mô phỏng ngay lập tức — chạy hoàn toàn trên trình
              duyệt, không cần phần cứng lượng tử.
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-12">
          <CircuitPlayground />
        </Reveal>
      </div>
    </section>
  );
}
