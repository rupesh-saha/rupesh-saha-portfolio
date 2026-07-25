import type { Metadata } from "next";
import { Archivo_Black, Work_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SecurityProvider } from "@/components/providers/SecurityProvider";

const archivo = Archivo_Black({
  weight: "400",
  variable: "--font-archivo",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rupesh-saha.vercel.app"),
  title: {
    default: "Rupesh Saha | Full-Stack Developer",
    template: "%s | Rupesh Saha",
  },
  description: "Portfolio of Rupesh Saha, a creative Full-Stack Developer specializing in MERN stack and Next.js. I build bold, high-performance web applications.",
  keywords: ["Rupesh Saha", "Full-Stack Developer", "MERN Stack", "Next.js", "React", "Portfolio", "Web Developer", "Creative Developer", "Bangladesh"],
  authors: [{ name: "Rupesh Saha", url: "https://rupesh-saha.vercel.app" }],
  creator: "Rupesh Saha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rupesh-saha.vercel.app",
    title: "Rupesh Saha | Full-Stack Developer",
    description: "Portfolio of Rupesh Saha, a creative Full-Stack Developer specializing in MERN stack and Next.js.",
    siteName: "Rupesh Saha Portfolio",
    images: [
      {
        url: "/og-image.jpg", // Make sure to add an og-image.jpg to public/
        width: 1200,
        height: 630,
        alt: "Rupesh Saha Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rupesh Saha | Full-Stack Developer",
    description: "Portfolio of Rupesh Saha, a creative Full-Stack Developer specializing in MERN stack and Next.js.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${workSans.variable} ${jetbrains.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col font-body" suppressHydrationWarning>
        <SecurityProvider />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
