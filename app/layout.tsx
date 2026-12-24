import type { Metadata } from "next";
import { Manrope, Fraunces } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Khadem Ahmed | Risk, Audit & Compliance",
  description: "Executive portfolio of Khadem Ahmed, senior risk, audit and compliance leader.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
