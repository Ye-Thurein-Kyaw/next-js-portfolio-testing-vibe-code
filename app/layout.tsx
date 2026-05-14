import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ye Thurein Kyaw — Full-Stack Developer",
  description: "Portfolio of a passionate developer building beautiful digital experiences.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
