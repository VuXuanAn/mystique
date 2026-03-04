import { Locale } from "@/types";
import { getAllLocales } from "@/lib/api";
import { notFound } from "next/navigation";
import HeroSection from "@/components/homePage/HeroSection";
import DailyQuoteSection from "@/components/homePage/DailyQuoteSection";
import TopicsSection from "@/components/homePage/TopicsSection";
import TestimonialsSection from "@/components/homePage/TestimonialsSection";
import FAQSection from "@/components/homePage/FAQSection";
import { getDictionary } from "@/lib/dictionary";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = (await params) as { lang: Locale };
  const locales = await getAllLocales();
  if (!locales.includes(lang)) {
    notFound();
  }

  const dict = await getDictionary(lang);

  return (
    <div className="container mx-auto px-4 py-12 mt-10">
      <HeroSection lang={lang} dict={dict.home.hero} />
      <DailyQuoteSection />
      <TopicsSection dict={dict.home.topics} />
      <TestimonialsSection dict={dict.home.testimonials} />
      <FAQSection dict={dict.home.faqs} />
    </div>
  );
}
