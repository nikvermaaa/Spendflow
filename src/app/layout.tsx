import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpendFlow | Zero-AI-Cost Spend & Vendor Approval Hub",
  description:
    "A modern corporate spend and vendor approval platform powered by Claude via MCP with zero AI inside.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-gray-950 text-gray-100 min-h-screen antialiased selection:bg-indigo-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
