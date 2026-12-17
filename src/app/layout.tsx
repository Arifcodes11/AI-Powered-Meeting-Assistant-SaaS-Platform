import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TRPCReactProvider } from "@/trpc/client";
import { Toaster } from "sonner";
import { NuqsAdapter } from "nuqs/adapters/next";


const inter = Inter({
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Meet.AI — AI Meeting Assistant",
  description:
    "AI-powered video meetings with custom agents, live transcripts, recordings, smart summaries and post-meeting Q&A powered by Gemini.",
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <NuqsAdapter>
    <TRPCReactProvider>
      <html lang="en">
        <body 
        className={`${inter.className} antialiased`}>
          <Toaster/>
          {children}
          </body>
      </html>
    </TRPCReactProvider>
    </NuqsAdapter>
  );
}
