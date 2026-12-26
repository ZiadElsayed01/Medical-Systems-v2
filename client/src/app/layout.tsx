import type { Metadata } from "next";
import { Roboto, Roboto_Condensed } from "next/font/google";
import { MotionProvider } from "@/components/providers/motion-provider";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
});

const robotoCondensed = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Medical Systems",
  description:
    "Search & Find Your Medical Products For Your Clinic. Discover premium medical equipment and solutions tailored for modern healthcare facilities. Quality products you can trust.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={robotoCondensed.variable}>
      <body className={`${roboto.className} antialiased`}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
