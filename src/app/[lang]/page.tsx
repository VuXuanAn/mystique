import { Locale } from "@/types";
import { getAllLocales } from "@/lib/api";

import { notFound } from "next/navigation";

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

  return (
    <div className="mx-auto  py-12 mt-20 ">
      <div className="grid grid-cols-2">
        <div className="mt-10  w-3/4 mx-auto">
          <h1 className="text-left font-bold text-2xl my-10 ">Mystique</h1>

          <p>
            Chào mừng bạn đã đến với nơi giao thoa của những thông điệp từ vũ
            trụ. Không phải ngẫu nhiên mà bạn dừng chân tại đây. Bạn đang tìm
            kiếm lời giải đáp cho những trăn trở trong tình yêu, sự nghiệp, hay
            đơn giản là muốn thấu hiểu chính mình?
          </p>
          <p className="mt-4">
            Hãy thả lỏng tâm trí, hít một hơi thật sâu và để những lá bài tại
            Mystique soi sáng con đường phía trước của bạn.
          </p>
        </div>
      </div>
    </div>
  );
}
