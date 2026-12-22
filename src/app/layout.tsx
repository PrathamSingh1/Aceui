import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@fontsource/commit-mono/latin-400.css";
import "@fontsource/commit-mono/latin-700.css";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { DevToolbar } from "@/components/dev-toolbar";
import { Navbar } from "@/components/layout/navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "AceUI — Animated React Components",
  description:
    "Beautiful, animated UI components for React and Next.js. Copy, paste, customize.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable + " font-sans"} suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          {children}
          {process.env.NODE_ENV === "development" && <DevToolbar />}
        </ThemeProvider>
      </body>
    </html>
  );
}
