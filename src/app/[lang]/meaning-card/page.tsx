import { Locale } from "@/types";
import { getAllLocales } from "@/lib/api";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MAJOR_ARCANA,
  WANDS,
  CUPS,
  SWORDS,
  PENTACLES
} from "@/constants/tarrot-cards";

export default async function MeaningCard({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = (await params) as { lang: Locale };
  const locales = await getAllLocales();
  if (!locales.includes(lang)) {
    notFound();
  }

  const sections = [
    { title: lang === 'vi' ? "Bộ Ẩn Chính (Major Arcana)" : "Major Arcana", subtitle: lang === 'vi' ? "Đại diện cho những bài học lớn, các giai đoạn quan trọng trong cuộc đời." : "Represents major lessons and life stages.", cards: MAJOR_ARCANA },
    { title: lang === 'vi' ? "Bộ Gậy (Wands)" : "Suit of Wands", subtitle: lang === 'vi' ? "Đại diện cho hành động, năng lượng và đam mê." : "Represents action, energy, and passion.", cards: WANDS },
    { title: lang === 'vi' ? "Bộ Cốc (Cups)" : "Suit of Cups", subtitle: lang === 'vi' ? "Đại diện cho cảm xúc, tình yêu và trực giác." : "Represents emotions, love, and intuition.", cards: CUPS },
    { title: lang === 'vi' ? "Bộ Kiếm (Swords)" : "Suit of Swords", subtitle: lang === 'vi' ? "Đại diện cho trí tuệ, tư duy và thử thách." : "Represents intellect, thoughts, and challenges.", cards: SWORDS },
    { title: lang === 'vi' ? "Bộ Tiền (Pentacles)" : "Suit of Pentacles", subtitle: lang === 'vi' ? "Đại diện cho vật chất, tài chính và công việc." : "Represents material aspects, finance, and work.", cards: PENTACLES },
  ];

  return (
    <div className="container mx-auto px-4 py-12 mt-10">
      {/* HEADER SECTION */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h1 className="font-bold text-4xl text-[#361369] mb-6">
          {lang === 'vi' ? "Ý Nghĩa 78 Lá Bài Tarot" : "Meaning of 78 Tarot Cards"}
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          {lang === 'vi'
            ? "Mỗi lá bài Tarot là một cánh cửa mở ra những tầng sâu của tâm thức. Khám phá biểu tượng, thông điệp và lời khuyên ẩn chứa trong 22 lá Bộ Ẩn Chính và 56 lá Bộ Ẩn Phụ."
            : "Each Tarot card is a doorway to the depths of consciousness. Explore the symbols, messages, and advice hidden within the 22 Major Arcana and 56 Minor Arcana cards."}
        </p>
      </div>

      {sections.map((section, sIdx) => (
        <section key={sIdx} className="mb-20">
          <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-3xl font-bold text-[#361369]">
                {section.title}
              </h2>
              <p className="text-gray-500 mt-2">
                {section.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {section.cards.map((card) => (
              <Link
                href={`/${lang}/cac-la-bai/${card.id}`}
                key={card.id}
                className="group cursor-pointer"
              >
                {/* Khung lá bài */}
                <div className="bg-gray-100 rounded-xl aspect-[2/3] w-full mb-4 relative overflow-hidden shadow-sm group-hover:-translate-y-2 group-hover:shadow-xl transition-all duration-300 border-2 border-transparent group-hover:border-[#542d91]">
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                </div>

                {/* Thông tin lá bài */}
                <div className="text-center px-1">
                  <p className="text-xs font-bold text-[#542d91] mb-1">
                    {section.cards === MAJOR_ARCANA ? card.number : `#${card.number}`}
                  </p>
                  <h3 className="font-bold text-gray-900 group-hover:text-[#542d91] transition-colors line-clamp-1">
                    {lang === 'vi' ? card.viName : card.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                    {card.keyword}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
