import type { Block } from "@/lib/posts";
import { Sparkle } from "@/components/icons";

export function PostContent({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => (
        <BlockRenderer key={i} block={block} />
      ))}
    </div>
  );
}

function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="scroll-mt-24 pt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="pt-2 text-xl font-semibold tracking-tight text-white">
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p className="text-[1.0625rem] leading-8 text-white/70">{block.text}</p>
      );
    case "ul":
      return (
        <ul className="space-y-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-white/70">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
              <span className="leading-7">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="space-y-2.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-white/70">
              <span className="grid size-6 shrink-0 place-items-center rounded-full border border-brand-400/25 bg-brand-500/10 font-mono text-xs text-brand-200">
                {i + 1}
              </span>
              <span className="pt-0.5 leading-7">{item}</span>
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-brand-400/50 bg-brand-500/[0.04] py-3 pl-5 pr-4 text-lg font-medium italic leading-8 text-white/80">
          {block.text}
        </blockquote>
      );
    case "callout":
      return (
        <div className="flex gap-3 rounded-xl border border-brand-400/20 bg-brand-500/[0.07] p-4">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-brand-500/20 text-brand-200">
            <Sparkle className="size-4" />
          </span>
          <p className="text-sm leading-7 text-brand-100/90">{block.text}</p>
        </div>
      );
    case "code":
      return (
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#070a14]">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            {block.lang && (
              <span className="ml-2 font-mono text-[11px] uppercase tracking-wide text-white/35">
                {block.lang}
              </span>
            )}
          </div>
          <pre className="overflow-x-auto p-4 text-sm leading-6">
            <code className="font-mono text-brand-100/90">{block.code}</code>
          </pre>
        </div>
      );
    default:
      return null;
  }
}
