import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./journey.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.prashant-bhattarai.com.np"),
  title: {
    default: "Prashant Bhattarai — Mechanical Engineering & Autonomous Systems",
    template: "%s | Prashant Bhattarai",
  },
  description:
    "Portfolio of Prashant Bhattarai — Mechanical Engineering at Mississippi State University (4.00 GPA, Tau Beta Pi). EcoCAR Vehicle Hardware Integration, CAVS autonomy research, robotics perception, and non-linear control.",
  openGraph: {
    title: "Prashant Bhattarai — Mechanical Engineering & Autonomous Systems",
    description:
      "EV hardware integration (EcoCAR), autonomous robotics research (CAVS), C++ perception, Isaac Sim, and non-linear MPC.",
    url: "https://www.prashant-bhattarai.com.np",
    siteName: "Prashant Bhattarai",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prashant Bhattarai — Mechanical Engineering & Autonomous Systems",
    description:
      "EV hardware integration (EcoCAR), autonomous robotics research (CAVS), C++ perception, Isaac Sim, and non-linear MPC.",
  },
};

export const viewport: Viewport = { themeColor: "#101311" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
