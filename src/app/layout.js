import { Inter, Outfit } from "next/font/google"; // Naye fonts import kiye
import "./globals.css";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";

// Body text ke liye clean font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Headings ke liye stylish font
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "DigiPlus | Premium Agency",
  description: "High-quality digital solutions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}