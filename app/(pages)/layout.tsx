// app/layout.tsx
import "../globals.css";
import type { Metadata } from "next";
import GlitchIntro from "@/components/effects/GlitchIntro";

export const metadata: Metadata = {
  title: "Bagui",
  description: "SEO, Tráfego, Automações e Dev Web",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <GlitchIntro />
        {children}
      </body>
    </html>
  );
}
