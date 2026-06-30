import type { Metadata } from "next";
import { categories, getAllPosts } from "@/lib/posts";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { PostCard } from "@/components/blog/post-card";
import { BlogList } from "@/components/blog/blog-list";
import { Sparkle } from "@/components/icons";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Bài viết kỹ thuật về Quantum Algorithms và Quantum Machine Learning từ đội ngũ nghiên cứu Quantum AI Lab.",
};

export default function BlogPage() {
  const allPosts = getAllPosts();
  const featured = allPosts[0];

  return (
    <section className="relative pt-32 pb-24 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-50" />
        <div className="absolute left-1/2 top-0 h-80 w-[44rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Badge className="mx-auto">
              <Sparkle className="size-3.5" />
              Blog kỹ thuật
            </Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              Khám phá <span className="text-gradient-blue">trí tuệ lượng tử</span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-white/55">
              Phân tích chuyên sâu về thuật toán lượng tử và học máy lượng tử —
              từ lý thuyết nền tảng đến ứng dụng thực tế.
            </p>
          </Reveal>
        </div>

        {/* Featured */}
        <Reveal delay={200} className="mt-14">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-white/50">
            <span className="size-1.5 rounded-full bg-brand-400" />
            Bài viết nổi bật
          </div>
          <PostCard post={featured} featured />
        </Reveal>

        {/* All posts with filter */}
        <Reveal delay={260} className="mt-16">
          <h2 className="mb-6 text-lg font-semibold tracking-tight text-white">
            Tất cả bài viết
          </h2>
          <BlogList posts={allPosts} categories={categories} />
        </Reveal>
      </div>
    </section>
  );
}
