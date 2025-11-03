import { Nunito_Sans, Noto_Sans, Figtree } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import "./globals.css";

const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["600", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const noto = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata = {
  title: "Shaun M — Frontend Engineer",
  description:
    "Portfolio and blog of Shaun M, a frontend engineer specializing in web development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${noto.variable} ${figtree.variable}`}>
      <body
        className={`${nunito.variable} ${figtree.variable} antialiased bg-[#f8fafc] min-h-screen`}
      >
        <AnimatedBackground />
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
