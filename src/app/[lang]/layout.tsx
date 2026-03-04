import { Metadata } from "next";
import { Locale } from "@/types";
import { getAllLocales } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { Roboto } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import ConstellationBackground from "@/components/ConstellationBackground";

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["vietnamese"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://help.swag.live",
  ),
  title: {
    default: "Mystique",
    template: "%s | Sarot Mystique",
  },
  description:
    "Find answers, guides, and support for all SWAG services — live streaming, payments, account setup, and more.",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    siteName: "Mystique",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Mystique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/banner.jpg"],
  },
};

export async function generateStaticParams() {
  const locales = await getAllLocales();
  return locales.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = (await params) as { lang: Locale };
  const locales = await getAllLocales();
  if (!locales.includes(lang)) {
    notFound();
  }

  return (
    <html lang={lang} className="h-full" suppressHydrationWarning>
      <body
        className={`antialiased h-full font-sans bg-white ${roboto.variable}`}
      >
        <ConstellationBackground >
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="flex flex-col min-h-screen mx-auto">
              <Header lang={lang} />
              <main className="flex-grow pt-20">
                <BreadcrumbNav lang={lang} />
                {children}
              </main>
              <Footer lang={lang} />
            </div>
          </ThemeProvider>
        </ConstellationBackground>
      </body>
    </html>
  );
}
