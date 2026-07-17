import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohamad Aiman Rahimi — Software Engineer",
  description: "Full Stack Developer & Software Engineering Student at UniKL MIIT",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
