import "./globals.css";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Head from "next/head";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "TUWA Translation and Services",
  "url": "https://www.tuwatranslations.com",
  "logo": "https://www.tuwatranslations.com/tuwa%20logo%20png-01.png",
  "description": "Start and grow your business in Qatar with expert company formation, legal translation, PRO services, Hukoomi services, debt clearance, and certificate attestation.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Matar Qadeem",
    "addressLocality": "Doha",
    "addressCountry": "QA"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+974 7732 3214",
    "email": "tuwatranslations@gmail.com",
    "contactType": "customer service"
  },
  "sameAs": [
  ],
};

export const metadata = {
  title: "TUWA Translation and Services Qatar",
  description: "Expert Company Formation, Legal Translation, PRO Services, Debt Clearance, Hukoomi Services, and Certificate Attestation in Qatar. Your trusted business partner.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />

        {/* Canonical URL */}
        <link rel="canonical" href="https://www.tuwatranslations.com" />

        {/* Open Graph */}
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:url" content="https://www.tuwatranslations.com" />
        <meta property="og:image" content="https://www.tuwatranslations.com/tuwa%20logo%20png-01.png" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content="https://www.tuwatranslations.com/tuwa%20logo%20png-01.png" />

        {/* Favicon and Manifest */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </Head>

      <body className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased bg-white text-gray-900 w-full`}>
        <SpeedInsights />
        <main className="bg-transparent">
          <div className=" mx-auto">{children}</div>
        </main>
      </body>
    </html>
  );
}
