import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-saurabh-181.vercel.app"),
  title: "Saurabh Agnihotri — Software Development Engineer",
  description:
    "Software Development Engineer specializing in React.js, Next.js, and TypeScript. 2+ years building responsive, user-centric web applications.",
  keywords: ["Software Development Engineer", "React.js", "Next.js", "TypeScript", "Saurabh Agnihotri"],
  authors: [{ name: "Saurabh Agnihotri" }],
  openGraph: {
    title: "Saurabh Agnihotri — Software Development Engineer",
    description: "Software Development Engineer specializing in React.js, Next.js, Node.js, and TypeScript.",
    url: "https://portfolio-saurabh-181.vercel.app",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

import { ThemeProvider } from "./ThemeProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-transparent text-theme-text transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          
          {/* Universal Light Mode Dotted Background */}
          <div
            className="fixed inset-0 z-[-1] pointer-events-none block dark:hidden bg-theme-bg transition-colors duration-300"
            style={{
              backgroundImage: "radial-gradient(rgba(var(--accent-rgb), 0.18) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          
          {/* Universal Dark Mode Grid Background */}
          <div
            className="fixed inset-0 z-[-1] pointer-events-none hidden dark:block bg-theme-bg transition-colors duration-300"
            style={{
              backgroundImage:
                "linear-gradient(rgba(var(--accent-rgb), 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--accent-rgb), 0.04) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          <div
            className="fixed inset-0 z-[-1] pointer-events-none hidden dark:block transition-all duration-300"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(var(--accent-rgb), 0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(var(--accent-2-rgb), 0.05) 0%, transparent 60%)",
            }}
          />

          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
