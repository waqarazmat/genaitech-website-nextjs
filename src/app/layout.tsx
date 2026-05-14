import type { Metadata } from "next";
import "./globals.css";
import "aos/dist/aos.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import AOSInit from "@/components/AOSInit";

export const metadata: Metadata = {
  title: "GenAITech — AI that runs your workflows",
  description: "Chatbots, Automation, ML, Agents. Production-grade, from day one.",
  icons: { icon: "/assets/logo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AOSInit />
        <Header />
        {children}
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
