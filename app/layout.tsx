import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Cornrow Africa — Stories, Media & Technology", 
  description: "We create cinematic films, documentaries, digital experiences and media technology that help organizations tell important stories and move audiences across Africa and beyond.", };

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
