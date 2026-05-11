import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hassan Khan | AI SaaS Builder & Computer Science Student",
  description:
    "Portfolio of Hassan Khan, a Computer Science student building AI-powered SaaS products, full-stack web apps, prompt engineering workflows, and practical automation systems.",
  keywords: [
    "Hassan Khan",
    "AI SaaS Builder",
    "Computer Science Student",
    "Next.js Developer",
    "Prompt Engineering",
    "Full Stack Developer",
    "Supabase",
    "OpenAI SDK",
    "Portfolio",
  ],
  openGraph: {
    title: "Hassan Khan | AI SaaS Builder",
    description:
      "Portfolio of Hassan Khan, a Computer Science student building AI-powered SaaS products, full-stack web apps, prompt engineering workflows, and practical automation systems.",
    siteName: "Hassan Khan Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassan Khan | AI SaaS Builder",
    description:
      "Portfolio of Hassan Khan, a Computer Science student building AI-powered SaaS products, full-stack web apps, prompt engineering workflows, and practical automation systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
