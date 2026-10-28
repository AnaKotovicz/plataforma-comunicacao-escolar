import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { RoleProvider } from "../context/RoleContext";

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
      <body className="antialiased">
        <RoleProvider>
          {children}
        </RoleProvider>
      </body>
    </html>
  );
}