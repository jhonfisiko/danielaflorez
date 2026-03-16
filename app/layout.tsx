import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zootecnista Daniela Florez - Gerencia Porcina y Optimización",
  description: "zootecnista especializada en gerencia porcina y optimización de procesos. Con amplia experiencia en la industria porcina, Daniela Florez ofrece soluciones innovadoras para mejorar la eficiencia y productividad en granjas porcinas. Su enfoque se centra en la implementación de estrategias de manejo, nutrición y bioseguridad para maximizar el rendimiento y bienestar animal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
