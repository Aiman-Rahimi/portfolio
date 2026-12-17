import type { Metadata, Viewport } from "next";
import { Epilogue, Playfair_Display } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const body = Epilogue({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const title = "Rahimi Rahim, Software Engineer";
const description = "Full Stack Developer & Software Engineering Student at UniKL MIIT";

export const metadata: Metadata = {
  metadataBase: new URL("https://rahimirahim.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", type: "website", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#330913" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        {/* The opening plays once per visit */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.seen)document.documentElement.classList.add("seen");sessionStorage.seen=1}catch(e){}`,
          }}
        />
      </head>
      <body>
        <div className="doors" aria-hidden>
          <div className="door l">
            <span>Я</span>
          </div>
          <div className="door r">
            <span>R</span>
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
