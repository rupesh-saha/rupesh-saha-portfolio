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

const description = "Rupesh Saha is a web developer at Shams Digital and founder of Rootline Lab. Explore his Next.js projects, case studies, and engineering experience.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rupesh-saha.vercel.app"),
  title: {
    default: "Rupesh Saha | Full-Stack Developer",
    template: "%s | Rupesh Saha",
  },
  description,
  keywords: ["Rupesh Saha", "Full-Stack Developer", "MERN Stack", "Next.js", "React", "Portfolio", "Web Developer", "Creative Developer", "Bangladesh"],
  authors: [{ name: "Rupesh Saha", url: "https://rupesh-saha.vercel.app" }],
  creator: "Rupesh Saha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rupesh-saha.vercel.app",
    title: "Rupesh Saha | Full-Stack Developer",
    description,
    siteName: "Rupesh Saha Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rupesh Saha Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rupesh Saha | Full-Stack Developer",
    description,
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
