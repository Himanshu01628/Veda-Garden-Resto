import { Playfair_Display, Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata = {
  title: "Veda Garden | Premium Vegetarian Dining",
  description:
    "Experience organic luxury and culinary mindfulness at Veda Garden. Premium vegetarian fine dining with farm-to-table ingredients.",
  keywords: ["vegetarian restaurant", "fine dining", "organic food", "veda garden"],
  openGraph: {
    title: "Veda Garden | Premium Vegetarian Dining",
    description: "Experience organic luxury and culinary mindfulness.",
    type: "website",
    locale: "en_US",
    siteName: "Veda Garden",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veda Garden | Premium Vegetarian Dining",
    description: "Experience organic luxury and culinary mindfulness.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fff8f5] text-[#221a14] font-montserrat">
        <CartProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#221a14',
                color: '#fff8f5',
                borderRadius: '999px',
                padding: '12px 24px',
                fontSize: '14px',
                fontWeight: '600',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                boxShadow: '0 20px 60px -12px rgba(45, 36, 30, 0.3)',
              },
              success: {
                iconTheme: {
                  primary: '#d4af37',
                  secondary: '#221a14',
                },
              },
              error: {
                iconTheme: {
                  primary: '#c2512c',
                  secondary: '#fff8f5',
                },
              },
            }}
          />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
