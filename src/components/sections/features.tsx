import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import {
  Cpu,
  Brain,
  Bolt,
  Shield,
  Network,
  Layers,
  Sparkle,
} from "@/components/icons";

const features = [
  {
    icon: Cpu,
    title: "Điện toán lượng tử",
    desc: "Truy cập bộ xử lý lượng tử 1.024 qubit với độ kết hợp cao và sửa lỗi thời gian thực.",
    className: "lg:col-span-2",
    highlight: true,
  },
  {
    icon: Brain,
    title: "Quantum Machine Learning",
    desc: "Mạng nơ-ron lượng tử lai, tăng tốc huấn luyện trên không gian Hilbert.",
  },
  {
    icon: Bolt,
    title: "Tăng tốc tối ưu",
    desc: "Giải bài toán tối ưu tổ hợp nhanh hơn hàng nghìn lần so với phương pháp cổ điển.",
  },
  {
    icon: Shield,
    title: "Bảo mật lượng tử",
    desc: "Mã hóa kháng lượng tử và phân phối khóa QKD bảo vệ dữ liệu nhạy cảm.",
  },
  {
    icon: Network,
    title: "Hạ tầng phân tán",
    desc: "Điều phối khối lượng công việc giữa node cổ điển và lượng tử liền mạch.",
    className: "lg:col-span-2",
  },
];

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Badge className="mx-auto">
              <Layers className="size-3.5" />
              Nền tảng
            </Badge>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              Một nền tảng, toàn bộ vòng đời{" "}
              <span className="text-gradient-blue">AI lượng tử</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-white/55">
              Từ mã hóa dữ liệu, huấn luyện mô hình đến triển khai sản phẩm — mọi
              thứ bạn cần để xây dựng trên hạ tầng lượng tử.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal
                key={f.title}
                delay={i * 70}
                className={f.className}
              >
                <article
                  className={`card-hover group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 ${
                    f.highlight ? "sm:min-h-[15rem]" : ""
                  }`}
                >
                  {f.highlight && (
                    <div className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-brand-500/15 blur-3xl transition-opacity duration-300 group-hover:bg-brand-500/25" />
                  )}
                  <div className="relative">
                    <span className="grid size-11 place-items-center rounded-xl border border-brand-400/25 bg-brand-500/10 text-brand-300">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                      {f.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/55">
                      {f.desc}
                    </p>
                  </div>
                  {f.highlight && (
                    <div className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-brand-200">
                      <Sparkle className="size-3.5" />
                      QuantumCore v2 · sẵn sàng sản xuất
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
