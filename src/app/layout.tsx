import { ReactNode } from "react"; // ✅ ReactNode import karein
import "./globals.css";

// export const metadata = {
//   title: "Adapts.ai",
//   description:
//     "Adapts.ai automates app modernization, saving you 90% of the effort and time",
//   keywords:
//     "AI, app modernization, automation, software transformation, efficiency",
//   author: "Adapts.ai Team",
//   robots: "index, follow",
//   og: {
//     title: "Adapts.ai - Automate App Modernization",
//     description:
//       "Save 90% of the effort and time in app modernization with Adapts.ai",
//     image: "https://thumbs2.imgbox.com/d1/f6/xDmEf5lR_t.png",
//     url: "https://adapts-ai-five.vercel.app/",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     site: "@adaptsai",
//     title: "Adapts.ai - Automate App Modernization",
//     description:
//       "Save 90% of the effort and time in app modernization with Adapts.ai",
//     image: "https://thumbs2.imgbox.com/d1/f6/xDmEf5lR_t.png",
//   },
// };
export const metadata = {
  title: "Adapts.ai",
  description:
    "Adapts.ai automates app modernization, saving you 90% of the effort and time",
  metadataBase: new URL("https://adapts-ai-five.vercel.app/"),
  openGraph: {
    type: "website",
    title: "Adapts.ai",
    description:
      "Adapts.ai automates app modernization, saving you 90% of the effort and time",
    images: "https://thumbs2.imgbox.com/d1/f6/xDmEf5lR_t.png",
  },
};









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
