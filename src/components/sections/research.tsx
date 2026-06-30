import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ArrowUpRight, Brain, Globe } from "@/components/icons";

const papers = [
  {
    tag: "Quantum ML",
    title: "Mạng nơ-ron biến phân cho dữ liệu nhiều chiều",
    desc: "Phương pháp huấn luyện lai giảm 40% độ phức tạp tham số trên không gian Hilbert.",
    date: "2026",
  },
  {
    tag: "Tối ưu hóa",
    title: "Thuật toán QAOA thích ứng cho logistics",
    desc: "Giải bài toán định tuyến quy mô lớn nhanh hơn 1.000× so với phương pháp cổ điển.",
    date: "2025",
  },
  {
    tag: "Sửa lỗi",
    title: "Mã bề mặt ngưỡng thấp với qubit siêu dẫn",
    desc: "Đạt độ kết hợp logic vượt 99% nhờ kiến trúc sửa lỗi thời gian thực.",
    date: "2025",
  },
];

export function Research() {
  return (
    <section id="research" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-5%] top-1/3 h-72 w-72 rounded-full bg-brand-700/15 blur-[110px]" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <Badge>
                <Brain className="size-3.5" />
                Nghiên cứu
              </Badge>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
                Đẩy xa ranh giới của{" "}
                <span className="text-gradient-blue">khoa học lượng tử</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <ButtonLink href="#" variant="secondary" size="md">
              Xem tất cả công bố
              <ArrowUpRight className="size-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {papers.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <a
                href="#"
                className="card-hover group flex h-full flex-col rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-brand-400/25 bg-brand-500/10 px-2.5 py-1 text-xs font-medium text-brand-200">
                    {p.tag}
                  </span>
                  <span className="font-mono text-xs text-white/35">
                    {p.date}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-white">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
                  {p.desc}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 transition-colors group-hover:text-brand-200">
                  Đọc bài báo
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* About strip */}
        <div
          id="about"
          className="mt-20 grid scroll-mt-24 items-center gap-10 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-8 sm:p-12 lg:grid-cols-2"
        >
          <Reveal>
            <div>
              <Badge>
                <Globe className="size-3.5" />
                Về chúng tôi
              </Badge>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                Sứ mệnh dân chủ hóa trí tuệ lượng tử
              </h3>
              <p className="mt-4 text-white/55">
                Chúng tôi là nhóm các nhà vật lý, kỹ sư và nhà nghiên cứu AI tin
                rằng điện toán lượng tử sẽ định nghĩa lại giới hạn của trí tuệ
                nhân tạo. Quantum AI Lab xây dựng công cụ mở để mọi nhà phát
                triển đều có thể khai thác sức mạnh đó.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Phòng thí nghiệm liên ngành vật lý – AI",
                  "Hợp tác với 12 trường đại học toàn cầu",
                  "Cam kết nghiên cứu mở và tái lập được",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/70"
                  >
                    <span className="grid size-5 place-items-center rounded-full bg-brand-500/15 text-brand-300">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-3"
                      >
                        <path d="m5 12 4 4 10-10" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/[0.08] bg-grid sm:aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 via-transparent to-cyan-500/10" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="relative grid size-56 place-items-center">
                  <div className="absolute size-56 animate-[spin_24s_linear_infinite] rounded-full border border-brand-400/15" />
                  <div className="absolute size-40 animate-[spin_16s_linear_infinite_reverse] rounded-full border border-brand-300/20" />
                  <div className="absolute size-24 animate-[spin_10s_linear_infinite] rounded-full border border-cyan-300/25" />
                  <div className="size-3 rounded-full bg-brand-300 shadow-[0_0_24px_8px_rgba(96,165,250,0.6)]" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
