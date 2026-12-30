import { Poppins, Playfair_Display } from "next/font/google";
import Script from "next/script";
import ScrollTracker from "@/components/ScrollTracker";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

const siteUrl = "https://www.yomgupta.com/";
const title = "Rishabh Gupta | Video Editor & Thumbnail Designer";
const description =
  "Delhi-based video editor and thumbnail designer for YouTube and Instagram creators. Explore Rishabh Gupta’s long-form edits, Shorts, Reels and thumbnails.";
const portrait = new URL("/img/pfpf%20v2.jpg", siteUrl).href;

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  name: title,
  mainEntity: {
    "@type": "Person",
    name: "Rishabh Gupta",
    alternateName: "mr_yom_gupta",
    jobTitle: "Video Editor and Thumbnail Designer",
    url: siteUrl,
    image: portrait,
    sameAs: ["https://www.instagram.com/mr_yom_gupta/"],
    workLocation: { "@type": "City", name: "Delhi, India" },
    knowsAbout: ["YouTube video editing", "Instagram Reels", "Thumbnail design", "Motion graphics"],
  },
};

export const metadata = {
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "profile",
    url: siteUrl,
    title,
    description,
    images: [{ url: portrait, width: 1080, height: 1080, alt: "Rishabh Gupta" }],
  },
  twitter: { card: "summary", title, description, images: [portrait] },
  keywords: [
    "video editor",
    "thumbnail designer",
    "YouTube video editor",
    "Instagram reels editor",
    "motion graphics",
    "Rishabh Gupta",
    "mr_yom_gupta",
    "Delhi video editor",
    "international creator editor",
  ],
  icons: {
    icon: "/icon.jpg",
  },
};

export const viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body
        className="antialiased font-sans bg-black text-white min-h-screen overflow-x-hidden"
        suppressHydrationWarning
      >
        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-MLEE9CG5YH"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MLEE9CG5YH');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
        />
        <ScrollTracker />
        {children}
      </body>
    </html>
  );
}
