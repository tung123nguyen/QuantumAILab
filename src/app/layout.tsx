import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Quantum AI Lab — Research at the quantum frontier of intelligence",
    template: "%s · Quantum AI Lab",
  },
  description:
    "Quantum AI Lab xây dựng nền tảng trí tuệ nhân tạo thế hệ mới trên nền tảng điện toán lượng tử. Nghiên cứu, mô hình và hạ tầng cho tương lai.",
  keywords: [
    "Quantum AI",
    "Quantum Computing",
    "Machine Learning",
    "AI Research",
    "Quantum Machine Learning",
  ],
  authors: [{ name: "Quantum AI Lab" }],
  openGraph: {
    title: "Quantum AI Lab",
    description:
      "Research at the quantum frontier of intelligence. Nền tảng AI thế hệ mới trên điện toán lượng tử.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="vi"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <div className="relative flex min-h-dvh flex-col overflow-x-clip">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
