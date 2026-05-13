import type { Metadata } from "next";
import { Outfit, Inter, Poppins } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GeNex Hospitals And Rehab | Integrated Rehabilitation Ecosystem",
  description: "Specialized rehabilitation programs including Neuro, Orthopedic, Burn Care, and more. Modern infrastructure and expert care in Hyderabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${inter.variable} ${poppins.variable} antialiased flex flex-col min-h-screen`}>
        <div className="flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
