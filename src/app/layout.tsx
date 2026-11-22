import type { Metadata } from "next";

/**
 * Minimal root layout for the portfolio preview.
 *
 * The site itself is static (public/index.html + styles.css + main.js).
 * This layout only matters for the fallback renderer in page.tsx — it keeps
 * the document head correct and loads the same static assets.
 */
export const metadata: Metadata = {
  title: "Ammar Abdulhafez — AI-Assisted Web Developer",
  description:
    "Ammar Abdulhafez is an AI-assisted web developer in Doha, Qatar, building functional, accessible websites and interactive experiences — including Hikma AI, an adaptive learning platform, and the Doty JJ academy website.",
  icons: { icon: "/assets/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="no-js" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
