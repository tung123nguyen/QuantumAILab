import Link from "next/link";
import { Github, LinkedIn, QuantumMark, Twitter } from "@/components/icons";

const columns = [
  {
    title: "Sản phẩm",
    links: [
      { label: "QuantumCore", href: "/#features" },
      { label: "Playground", href: "/playground" },
      { label: "QML Studio", href: "/#models" },
      { label: "API tài liệu", href: "#" },
    ],
  },
  {
    title: "Nghiên cứu",
    links: [
      { label: "Công bố", href: "/#research" },
      { label: "Blog kỹ thuật", href: "/blog" },
      { label: "Quantum Algorithms", href: "/blog" },
      { label: "Quantum ML", href: "/blog" },
    ],
  },
  {
    title: "Công ty",
    links: [
      { label: "Về chúng tôi", href: "/#about" },
      { label: "Tuyển dụng", href: "#" },
      { label: "Đối tác", href: "#" },
      { label: "Liên hệ", href: "/#contact" },
    ],
  },
  {
    title: "Pháp lý",
    links: [
      { label: "Bảo mật", href: "#" },
      { label: "Điều khoản", href: "#" },
      { label: "Giấy phép", href: "#" },
      { label: "Trạng thái", href: "#" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl border border-brand-400/30 bg-brand-500/10 text-brand-300">
                <QuantumMark className="size-5" />
              </span>
              <span className="text-[0.95rem] font-semibold tracking-tight">
                Quantum<span className="text-brand-400"> AI</span> Lab
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/45">
              Nghiên cứu và xây dựng trí tuệ nhân tạo trên nền tảng điện toán
              lượng tử.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[
                { icon: Github, label: "GitHub" },
                { icon: Twitter, label: "X" },
                { icon: LinkedIn, label: "LinkedIn" },
              ].map(({ icon: Icon, label }) => (
                <Link
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-lg border border-white/[0.07] text-white/55 transition-colors hover:border-brand-400/30 hover:text-brand-300"
                >
                  <Icon className="size-4.5" />
                </Link>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white/90">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Quantum AI Lab. Bảo lưu mọi quyền.
          </p>
          <p className="flex items-center gap-2 font-mono text-xs text-white/35">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Mọi hệ thống đang hoạt động
          </p>
        </div>
      </div>
    </footer>
  );
}
