import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider } from "@/lib/Context/AuthContext";
import { BoardProvider } from "@/lib/Context/BoardContext";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "TaskFlow ist ein Kanban-Taskmanager mit Drag & Drop, Kalender, Kontakten und Gast-Zugang – gebaut mit Next.js, React und Firebase.";

export const metadata: Metadata = {
  title: "TaskFlow",
  description,
  openGraph: {
    title: "TaskFlow",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          <AuthProvider>
            <BoardProvider>{children}</BoardProvider>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
