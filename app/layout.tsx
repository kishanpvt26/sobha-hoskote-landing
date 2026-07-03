import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import FloatingButtons from "@/components/FloatingButtons";
import { PopupProvider } from "@/components/PopupContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SOBHA ONEWORLD | Luxury Living in Greater Whitefield, Bangalore",
  description: "Experience unparalleled luxury at SOBHA ONEWORLD in Greater Whitefield, Hoskote, Bangalore. Premium 2, 3 & 4 BHK residences with world-class amenities.",
  keywords: "Sobha OneWorld, luxury apartments Bangalore, Greater Whitefield, Hoskote, premium real estate",
  icons: {
    icon: '/images/logo-main.jpg',
  },
  openGraph: {
    title: "SOBHA ONEWORLD | Luxury Living in Greater Whitefield",
    description: "Experience unparalleled luxury at SOBHA ONEWORLD in Greater Whitefield, Hoskote, Bangalore.",
    url: "https://sobhaoneworld.com",
    siteName: "SOBHA ONEWORLD",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <PopupProvider>
          {children}
          <FloatingButtons />
        </PopupProvider>
      </body>
    </html>
  );
}
