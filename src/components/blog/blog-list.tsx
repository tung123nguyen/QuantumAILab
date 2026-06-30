"use client";

import { useEffect, useMemo, useState } from "react";
import type { Category, Post } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { PostCard } from "@/components/blog/post-card";

export function BlogList({
  posts,
  categories,
}: {
  posts: Post[];
  categories: Category[];
}) {
  const [active, setActive] = useState<string>("all");

  // Cho phép link như /blog?cat=quantum-algorithms mở sẵn bộ lọc tương ứng.
  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get("cat");
    if (cat && categories.some((c) => c.slug === cat)) setActive(cat);
  }, [categories]);

  const filtered = useMemo(
    () => (active === "all" ? posts : posts.filter((p) => p.category === active)),
    [active, posts],
  );

  const tabs = [{ slug: "all", name: "Tất cả" }, ...categories];

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const isActive = active === tab.slug;
          const count =
            tab.slug === "all"
              ? posts.length
              : posts.filter((p) => p.category === tab.slug).length;
          return (
            <button
              key={tab.slug}
              type="button"
              onClick={() => setActive(tab.slug)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
                isActive
                  ? "border-brand-400/40 bg-brand-500/15 text-white"
                  : "border-white/[0.08] bg-white/[0.02] text-white/55 hover:border-white/20 hover:text-white",
              )}
            >
              {tab.name}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                  isActive ? "bg-brand-500/30 text-brand-100" : "bg-white/[0.06] text-white/40",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-white/45">
          Chưa có bài viết trong chủ đề này.
        </p>
      )}
    </div>
  );
}
