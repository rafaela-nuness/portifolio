import type { Metadata } from "next";
import { fraunces, instrumentSans, plexMono } from "@/lib/fonts";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import CustomCursor from "@/components/layout/CustomCursor";
import ParticleField from "@/components/ui/ParticleField";
import AtmosphereLight from "@/components/ui/AtmosphereLight";
import GrainOverlay from "@/components/ui/GrainOverlay";
import "./globals.css";
import SceneEnvironment from "@/components/layout/SceneEnvironment";

const siteUrl = "https://seudominio.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rafaela Nunes — Desenvolvedora & Criativa",
    template: "%s | Rafaela Nunes",
  },
  description:
    "Portfólio de Rafaela Nunes, desenvolvedora em formação que constrói experiências digitais unindo tecnologia, criatividade e propósito.",
  keywords: [
    "Rafaela Nunes",
    "desenvolvedora front-end",
    "portfólio desenvolvedor",
    "Next.js",
    "UX design",
    "desenvolvimento web",
  ],
  authors: [{ name: "Rafaela Nunes" }],
  creator: "Rafaela Nunes",
  applicationName: "Rafaela Nunes — Portfólio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    title: "Rafaela Nunes — Desenvolvedora & Criativa",
    description:
      "Entre código, criatividade e propósito. Construindo experiências digitais.",
    siteName: "Rafaela Nunes",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rafaela Nunes — Portfólio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafaela Nunes — Desenvolvedora & Criativa",
    description:
      "Entre código, criatividade e propósito. Construindo experiências digitais.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${instrumentSans.variable} ${plexMono.variable}`}
    >
  <body className="relative">
        <SmoothScrollProvider>
          <AtmosphereLight />
          <SceneEnvironment />
          <ParticleField />
          <GrainOverlay />
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}