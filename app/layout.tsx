import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://codeatlas.example"),
  title: "CodeAtlas — Living documentation for every repository",
  description: "Analyze source code, generate structured developer documentation, and validate every example in an interactive sandbox.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "CodeAtlas",
    description: "Turn repositories into living documentation.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeAtlas",
    description: "Turn repositories into living documentation.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
