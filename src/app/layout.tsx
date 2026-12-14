import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import { AssessmentProvider } from "@/context/AssessmentContext";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "QIC Assessment · Liberação por contrato",
  description:
    "Melhoria 372 — libera perguntas do QIC conforme o contrato do cliente, com override do executivo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${display.variable} ${body.variable} antialiased`}>
        <AssessmentProvider>
          <AppShell>{children}</AppShell>
        </AssessmentProvider>
      </body>
    </html>
  );
}
