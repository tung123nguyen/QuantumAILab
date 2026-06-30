import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "@/components/icons";

export function CTA() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-brand-600/20 via-brand-700/10 to-transparent px-6 py-16 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-grid opacity-30 mask-radial" />
              <div className="absolute left-1/2 top-0 h-72 w-[40rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-brand-500/25 blur-[120px]" />
            </div>
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
                Sẵn sàng xây dựng trên{" "}
                <span className="text-gradient">nền tảng lượng tử</span>?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-pretty text-white/60">
                Tham gia cùng các nhà nghiên cứu và kỹ sư đang định hình thế hệ
                trí tuệ nhân tạo tiếp theo. Bắt đầu miễn phí hôm nay.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href="#" size="lg" className="w-full sm:w-auto">
                  Tạo tài khoản
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </ButtonLink>
                <ButtonLink
                  href="#"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Trao đổi với chuyên gia
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
