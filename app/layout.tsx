import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learnspace — Student Dashboard",
  description: "Your personal learning hub",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-text antialiased h-dvh overflow-hidden">
        {children}
      </body>
    </html>
  );
}
