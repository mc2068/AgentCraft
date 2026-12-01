import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agentcraft: an unofficial guide to Claude Code",
  description:
    "A free, independent site that teaches you to get real work done with Claude Code. Not affiliated with Anthropic.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
