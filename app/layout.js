import "./globals.css";
import Navbar from "../components/Navbar";
import AnimatedBackground from "../components/AnimatedBackground";
import CursorGlow from "../components/CursorGlow";

export const metadata = {
  title: "Isaiah Samuel | Full Stack Developer",
  description:
    "Portfolio of Isaiah Samuel, a Full Stack Developer building modern and scalable web applications using React, Next.js and modern technologies.",
  keywords: [
    "Isaiah Samuel",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Isaiah Samuel" }],

  openGraph: {
    title: "Isaiah Samuel | Full Stack Developer",
    description:
      "Explore the portfolio of Isaiah Samuel showcasing modern web applications and software projects.",
    url: "https://your-portfolio-domain.com",
    siteName: "Isaiah Samuel Portfolio",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Isaiah Samuel | Full Stack Developer",
    description:
      "Explore the portfolio of Isaiah Samuel — Full Stack Developer building modern web applications.",
    creator: "@nifty_sam",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white transition-colors duration-500">

        <CursorGlow />
        <AnimatedBackground />

        <Navbar />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}