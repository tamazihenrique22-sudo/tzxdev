import type React from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CaioX - Desenvolvedor Discord",
  description:
    "Desenvolvedor especializado em bots para Discord e aplicações web modernas",
  openGraph: {
    title: "CaioX - Desenvolvedor Discord e Web",
    description:
      "Desenvolvedor especializado em bots para Discord e aplicações web modernas, criando soluções inovadoras e performáticas.",
    url: "https://port-caiox.vercel.app/",
    siteName: "CaioX Portfolio",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CaioX - Desenvolvedor Discord e Web",
    description:
      "Desenvolvedor especializado em bots para Discord e aplicações web modernas, criando soluções inovadoras e performáticas.",
  },
  generator: "CaioXDev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        {/* 🔴 Removido og:image */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="icon" href="/logo.png" type="image/png" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${orbitron.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
