import type { Metadata, Viewport } from "next";
import { DotGrid } from "./_components/dot-grid";
import { inconsolata, titillium } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stephen McLean — Staff Engineer",
  description: "Product engineer building in React and TypeScript.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#121315" },
  ],
};

// Runs before first paint so a saved light/dark choice never flashes the system theme.
// next/script's beforeInteractive defers inline code until the runtime loads, which is too late here.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${titillium.variable} ${inconsolata.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans text-ink selection:bg-accent/25">
        <DotGrid />
        {children}
      </body>
    </html>
  );
}
