import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Smart Web Care - Professional IT Solutions & Web Services",
  description:
    "Transform your digital presence with Smart Web Care. Expert web development, IT consulting, and comprehensive web solutions for growing businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head />
      <body className={`${onest.variable} relative antialiased`} suppressHydrationWarning>
          {children}
        </body>
    </html>
  );
}
