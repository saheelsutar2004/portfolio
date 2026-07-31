import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Saheel Sutar — Software Developer",
  description:
    "Portfolio of Saheel Sutar — a passionate software developer specializing in the MERN stack, full-stack applications, and AI-powered solutions.",
  keywords: [
    "Saheel Sutar",
    "Software Developer",
    "MERN Stack",
    "Next.js",
    "React",
    "AI Developer",
    "Portfolio",
  ],
  authors: [{ name: "Saheel Sutar" }],
  openGraph: {
    title: "Saheel Sutar — Software Developer",
    description:
      "Portfolio of Saheel Sutar — full-stack developer and AI enthusiast.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F0F0F0] font-(--font-inter) leading-[1.65] text-[#222222] antialiased">
        {children}
      </body>
    </html>
  );
}
