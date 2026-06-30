import Link from "next/link";
import type { Post } from "@/lib/posts";
import { formatDate, getCategory } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Bolt, Brain, QuantumMark } from "@/components/icons";

const categoryIcon: Record<string, typeof Bolt> = {
  "quantum-algorithms": Bolt,
  "quantum-machine-learning": Brain,
};

export function PostCard({
  post,
  featured = false,
}: {
  post: Post;
  featured?: boolean;
}) {
  const category = getCategory(post.category);
  const Icon = categoryIcon[post.category] ?? QuantumMark;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "card-hover group flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]",
        featured && "sm:flex-row",
      )}
    >
      {/* Cover */}
      <div
        className={cn(
          "relative grid place-items-center overflow-hidden border-b border-white/[0.06] bg-grid",
          featured
            ? "min-h-48 sm:min-h-full sm:w-2/5 sm:border-b-0 sm:border-r"
            : "h-40",
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 via-transparent to-cyan-500/10" />
        <div className="absolute -right-8 -top-8 size-32 rounded-full bg-brand-500/15 blur-2xl transition-opacity group-hover:bg-brand-500/25" />
        <span className="relative grid size-14 place-items-center rounded-2xl border border-brand-400/25 bg-brand-500/10 text-brand-300">
          <Icon className="size-7" />
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full border border-brand-400/25 bg-brand-500/10 px-2.5 py-1 font-medium text-brand-200">
            {category?.name}
          </span>
          <span className="text-white/35">·</span>
          <span className="font-mono text-white/40">
            {post.readingMinutes} phút đọc
          </span>
        </div>

        <h3
          className={cn(
            "mt-3 font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-brand-200",
            featured ? "text-xl sm:text-2xl" : "text-lg",
          )}
        >
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-full bg-brand-500/15 text-xs font-semibold text-brand-200">
              {post.author.name
                .split(" ")
                .slice(-1)[0]
                .charAt(0)}
            </span>
            <div className="leading-tight">
              <div className="text-xs font-medium text-white/80">
                {post.author.name}
              </div>
              <div className="text-[11px] text-white/40">
                {formatDate(post.date)}
              </div>
            </div>
          </div>
          <ArrowUpRight className="size-4 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-300" />
        </div>
      </div>
    </Link>
  );
}
