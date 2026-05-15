import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";
import ScrollToTop from "@/components/ui/ScrollToTop";
import SocialSidebar from "@/components/ui/SocialSidebar";
import MusicPlayer from "@/components/ui/MusicPlayer";

export const metadata: Metadata = {
  title: "Nhu Trung Kien | .NET Fullstack Developer",
  description:
    "Portfolio of a passionate .NET Fullstack Developer specializing in clean code and scalable applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300..700&family=Inter:wght@100..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
        <script src="https://cdn.plot.ly/plotly-2.32.0.min.js" async></script>
      </head>
      <body className="antialiased min-h-screen">
        <LanguageProvider>
          {children}
          <SocialSidebar />
          <MusicPlayer />
          <ScrollToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
