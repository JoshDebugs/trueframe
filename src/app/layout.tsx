import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { env } from "@/lib/env";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  metadataBase: new URL(env.appUrl),
  title: {
    default: "Trueframe — AI headshots that actually look like you",
    template: "%s · Trueframe",
  },
  description:
    "Studio-quality AI headshots built for every face — every skin tone, hair texture, and gender. See every photo. Full refund if it's not you, even after you download.",
  keywords: [
    "ai headshots",
    "ai headshot generator",
    "ai headshots that look like me",
    "professional headshots ai",
    "ai headshots for women",
    "linkedin headshot ai",
  ],
  openGraph: {
    title: "Trueframe — AI headshots that actually look like you",
    description:
      "Built for every face. Honest refund. The AI headshot tool that actually looks like you.",
    url: env.appUrl,
    siteName: "Trueframe",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="en">
      <body>
        <Providers>
          <Nav user={user} />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
