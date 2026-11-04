import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { RoleProvider } from "../context/RoleContext";
import { FeedProvider } from "../context/FeedContext";
import { TopNavbar } from "../components/TopNavbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "RiseUp - Rede Social de Aprendizado",
  description: "Linguagem visual para aprender, colaborar e crescer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body className="antialiased bg-surface-background text-content-primary font-sans min-h-screen">
        <RoleProvider>
          <FeedProvider>
            <TopNavbar />
            {children}
          </FeedProvider>
        </RoleProvider>
      </body>
    </html>
  );
}
