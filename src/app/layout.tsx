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
  title: "MeetAI - AI-Powered Meeting Assistant",
  description:
    "AI-powered video meetings with custom agents, transcripts, recordings, summaries and post-meeting Q&A.",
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
