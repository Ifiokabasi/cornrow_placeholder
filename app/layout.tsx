import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cornrow Africa — Stories Worth Telling",
  description:
    "We make films, documentaries and human stories from Africa — while building the people and platforms shaping the future of African storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
