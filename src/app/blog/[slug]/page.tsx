import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatDate,
  getAllPosts,
  getCategory,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/posts";
import { PostContent } from "@/components/blog/post-content";
import { PostCard } from "@/components/blog/post-card";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "@/components/icons";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Không tìm thấy bài viết" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const category = getCategory(post.category);
  const related = getRelatedPosts(post);

  return (
    <article className="relative pt-28 pb-24 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-[40rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link
          href="/blog"
          className="group inline-flex items-center gap-1.5 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowRight className="size-4 rotate-180 transition-transform group-hover:-translate-x-0.5" />
          Quay lại Blog
        </Link>

        {/* Header */}
        <header className="mt-6">
          <Link
            href={`/blog?cat=${category?.slug}`}
            className="inline-flex rounded-full border border-brand-400/25 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-200"
          >
            {category?.name}
          </Link>
          <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-white/55">
            {post.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-3 border-y border-white/[0.06] py-4">
            <span className="grid size-10 place-items-center rounded-full bg-brand-500/15 text-sm font-semibold text-brand-200">
              {post.author.name.split(" ").slice(-1)[0].charAt(0)}
            </span>
            <div className="leading-tight">
              <div className="text-sm font-medium text-white/85">
                {post.author.name}
              </div>
              <div className="text-xs text-white/45">{post.author.role}</div>
            </div>
            <div className="ml-auto text-right text-xs text-white/45">
              <div>{formatDate(post.date)}</div>
              <div className="font-mono">{post.readingMinutes} phút đọc</div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="mt-10">
          <PostContent blocks={post.content} />
        </div>

        {/* Tags */}
        <div className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 font-mono text-xs text-white/50"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Author CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:flex-row sm:items-center">
          <div>
            <div className="text-sm font-semibold text-white">
              Muốn tìm hiểu sâu hơn?
            </div>
            <p className="mt-1 text-sm text-white/50">
              Trao đổi với đội ngũ nghiên cứu của Quantum AI Lab.
            </p>
          </div>
          <ButtonLink href="/#contact" size="md" className="shrink-0">
            Liên hệ
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonLink>
        </div>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight text-white">
              Bài viết liên quan
            </h2>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm text-brand-300 transition-colors hover:text-brand-200"
            >
              Xem tất cả
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
