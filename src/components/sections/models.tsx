import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight, Check, Cpu } from "@/components/icons";

const models = [
  {
    name: "Q-Nano",
    tagline: "Suy luận nhẹ ở biên",
    price: "Miễn phí",
    features: ["64 qubit ảo", "API suy luận cơ bản", "Cộng đồng hỗ trợ"],
    cta: "Dùng thử",
    variant: "secondary" as const,
  },
  {
    name: "Q-Core",
    tagline: "Cân bằng hiệu năng & chi phí",
    price: "Phổ biến",
    features: [
      "512 qubit logic",
      "Huấn luyện lai QML",
      "SLA 99.9% & ưu tiên",
      "Bộ công cụ tối ưu hóa",
    ],
    cta: "Bắt đầu ngay",
    variant: "primary" as const,
    featured: true,
  },
  {
    name: "Q-Max",
    tagline: "Quy mô nghiên cứu chuyên sâu",
    price: "Liên hệ",
    features: ["1.024 qubit logic", "Cụm riêng chuyên dụng", "Hỗ trợ kỹ sư 24/7"],
    cta: "Liên hệ bán hàng",
    variant: "secondary" as const,
  },
];

export function Models() {
  return (
    <section id="models" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Badge className="mx-auto">
              <Cpu className="size-3.5" />
              Mô hình
            </Badge>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              Chọn năng lực lượng tử{" "}
              <span className="text-gradient-blue">phù hợp với bạn</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-white/55">
              Mở rộng linh hoạt từ thử nghiệm cá nhân đến triển khai nghiên cứu
              quy mô lớn.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid items-start gap-5 lg:grid-cols-3">
          {models.map((m, i) => (
            <Reveal key={m.name} delay={i * 90}>
              <article
                className={`card-hover relative flex h-full flex-col rounded-2xl border p-7 ${
                  m.featured
                    ? "border-brand-400/40 bg-gradient-to-b from-brand-500/[0.12] to-white/[0.02] shadow-2xl shadow-brand-900/40 lg:-mt-4 lg:pb-9"
                    : "border-white/[0.07] bg-white/[0.02]"
                }`}
              >
                {m.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-brand-400/40 bg-brand-500 px-3 py-1 text-xs font-medium text-white shadow-lg shadow-brand-500/40">
                    Khuyến nghị
                  </span>
                )}
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {m.name}
                  </h3>
                  <span className="font-mono text-sm text-brand-200">
                    {m.price}
                  </span>
                </div>
                <p className="mt-1 text-sm text-white/50">{m.tagline}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {m.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-white/70"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                        <Check className="size-3.5" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <ButtonLink
                  href="#contact"
                  variant={m.variant}
                  size="md"
                  className="mt-7 w-full"
                >
                  {m.cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
