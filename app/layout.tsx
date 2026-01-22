import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "E-Tech Softwares | Custom Software Solutions & Digital Transformation",
  description: "E-Tech Softwares specializes in custom software development, intelligent automation, and AI/BI integration to drive operational efficiency and business growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-8">
          <div className="container-custom text-center">
            <p>© 2024 E-Tech Softwares. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}