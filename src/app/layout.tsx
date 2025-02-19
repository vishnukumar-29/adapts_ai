import { ReactNode } from "react"; // ✅ ReactNode import karein
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import Footer from "@/components/common/Footer";
import BackToTop from "@/components/common/BackToTop";

// ✅ Metadata ka type define karna optional hai
export const metadata = {
  title: "Adapts.ai",
  description:
    "Adapts.ai automates app modernization, saving you 90% of the effort and time",
  keywords:
    "AI, app modernization, automation, software transformation, efficiency",
  author: "Adapts.ai Team",
  robots: "index, follow",
  og: {
    title: "Adapts.ai - Automate App Modernization",
    description:
      "Save 90% of the effort and time in app modernization with Adapts.ai",
    image: "https://adapts-ai-ten.vercel.app/meta-image-v2.png",
    url: "https://adapts-ai-ten.vercel.app/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@adaptsai",
    title: "Adapts.ai - Automate App Modernization",
    description:
      "Save 90% of the effort and time in app modernization with Adapts.ai",
    image: "https://adapts-ai-ten.vercel.app/meta-image-v2.png",
  },
};

// ✅ `children` ko type define karein
interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <div className="overflow-hidden">
          <Navbar/>
          {children}
          <Faq />
          <Footer />
          <BackToTop/>
        </div>
      </body>
    </html>
  );
}
