import type { Metadata } from "next";
import { 
  Plus_Jakarta_Sans, 
  Caveat, 
  Architects_Daughter, 
  Shadows_Into_Light, 
  Permanent_Marker,
  Gloria_Hallelujah,
  Indie_Flower
} from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-handwriting-caveat",
  subsets: ["latin"],
});

const architectsDaughter = Architects_Daughter({
  variable: "--font-handwriting-architects",
  weight: "400",
  subsets: ["latin"],
});

const shadowsIntoLight = Shadows_Into_Light({
  variable: "--font-handwriting-shadows",
  weight: "400",
  subsets: ["latin"],
});

const permanentMarker = Permanent_Marker({
  variable: "--font-handwriting-marker",
  weight: "400",
  subsets: ["latin"],
});

const gloriaHallelujah = Gloria_Hallelujah({
  variable: "--font-handwriting-gloria",
  weight: "400",
  subsets: ["latin"],
});

const indieFlower = Indie_Flower({
  variable: "--font-handwriting-indie",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RecordEasy | Turn Text into Beautiful Handwriting & PDF",
  description: "RecordEasy helps college students convert text, code, and assignment content into beautiful handwritten notebook-style pages and downloadable PDFs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${plusJakartaSans.variable} 
        ${caveat.variable} 
        ${architectsDaughter.variable} 
        ${shadowsIntoLight.variable} 
        ${permanentMarker.variable} 
        ${gloriaHallelujah.variable} 
        ${indieFlower.variable} 
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col font-sans bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
