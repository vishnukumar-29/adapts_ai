import { ReactNode } from "react";
import "./globals.css";

export function generateMetadata({ description }: { description?: string }) {
  return {
    title: "Adapts.ai",
    description:
      description ||
      "Adapts.ai automates app modernization, saving you 90% of the effort and time",
    metadataBase: new URL("https://adapts-ai-five.vercel.app/"),
    openGraph: {
      type: "website",
      title: "Adapts.ai",
      description:
        description ||
        "Adapts.ai automates app modernization, saving you 90% of the effort and time",
      images: "https://thumbs2.imgbox.com/d1/f6/xDmEf5lR_t.png",
    },
  };
}

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
