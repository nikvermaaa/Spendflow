import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpendFlow — Corporate spend, beautifully connected",
  description:
    "An all-in-one corporate spend and vendor approval hub powered by Claude via MCP with zero AI inside.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white min-h-screen antialiased selection:bg-white selection:text-black font-sans">
        {children}
      </body>
    </html>
  );
}
