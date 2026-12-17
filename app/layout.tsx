import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hussain | AI Automation Engineer",
  description:
    "Hussain designs AI-powered workflows, business automations, chatbots and intelligent integrations using n8n, Make.com and Zapier.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
