import type { Metadata } from "next";
import { Lexend_Deca, Open_Sans } from "next/font/google";
import "./globals.css";

const lexend = Lexend_Deca({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const openSans = Open_Sans({
  variable: "--font-opensans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Parampara Organic ®️ | One Purity Can Change Everything",
  description: "Satvik Aahar, Shuddh Vichar - Parampara Organic Premium Quality Products.",
  icons: {
    icon: "/images/PO_FAVIC.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} ${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}

