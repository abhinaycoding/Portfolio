import "./globals.css";
import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Abhinay — Product Engineer",
  description:
    "Abhinay Nachankar — Product Engineer designing and building fast, memorable web systems and digital products.",
  icons: {
    icon: [
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg?v=2",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#f1ebe1] text-[#1f1b16] antialiased font-nb-mono selection:bg-[#ffae21]/60 selection:text-[#1f1b16]"
      >
        <SmoothScroll>
          <div className="relative z-10 min-h-dvh">{children}</div>
        </SmoothScroll>
      </body>
    </html>
  );
}
