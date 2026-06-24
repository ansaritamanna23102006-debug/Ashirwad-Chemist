import { Poppins, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Ashirvad Chemist | Premium Pharmacy & Wellness Store",
  description: "Providing genuine prescription medicines, daily health essentials, diabetes care, and trusted wellness products. Your partner in health and wellness.",
  keywords: "Ashirvad Chemist, premium pharmacy, medical store, genuine medicines, wellness products, healthcare essentials, diabetes care, BP monitoring, health and wellness",
  authors: [{ name: "Ashirvad Chemist" }],
  creator: "Ashirvad Chemist",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ashirvad Chemist - Your Trusted Partner in Health & Wellness",
    description: "Premium healthcare essentials, genuine prescription medicines, and family wellness products. Fast availability and trusted support.",
    url: "https://ashirvadchemist.com",
    siteName: "Ashirvad Chemist",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const pharmacySchema = {
  "@context": "https://schema.org",
  "@type": "Pharmacy",
  "name": "Ashirvad Chemist",
  "description": "Ashirvad Chemist is a premium medical store and pharmacy, offering genuine medicines, wellness products, and healthcare essentials.",
  "telephone": "+91-7822867278",
  "email": "ashirvad@gmail.com",
  "url": "https://ashirvadchemist.com",
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "08:00",
      "closes": "23:00"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Main Road, Near Noor Clinic",
    "addressLocality": "Ambernath",
    "addressRegion": "Maharashtra",
    "postalCode": "421501",
    "addressCountry": "IN"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pharmacySchema) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-white">
        <Navbar />
        {/* Padding-top matches navbar height */}
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
