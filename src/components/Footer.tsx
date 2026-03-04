import Link from "next/link";
import { Locale } from "@/types";
import { getDictionary } from "@/lib/dictionary";
import { Router } from "@/constants/router";

export default async function Footer({ lang }: { lang: Locale }) {
  const dict = await getDictionary(lang);

  return (
    <footer className="bg-[#361369] text-white py-12 w-full">
      <div className=" container px-6 md:px-12 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Cột 1: Sơ đồ trang */}
          <div>
            <h3 className="font-bold text-lg mb-6">Sơ đồ trang</h3>
            <ul className="space-y-4 text-gray-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link
                  href="/cac-la-bai"
                  className="hover:text-white transition-colors"
                >
                  Các Lá Bài
                </Link>
              </li>
              <li>
                <Link
                  href={Router.READING_PAGE}
                  className="hover:text-white transition-colors"
                >
                  Trải Bài
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 2: Công cụ đọc bài */}
          <div>
            <h3 className="font-bold text-lg mb-6">Công cụ đọc bài</h3>
            <ul className="space-y-4 text-gray-200">
              <li>
                <Link
                  href="/doc-bai"
                  className="hover:text-white transition-colors"
                >
                  Đọc bài
                </Link>
              </li>
              <li>
                <Link
                  href="/boi-tarot-1-la"
                  className="hover:text-white transition-colors"
                >
                  Bói Tarot 1 lá
                </Link>
              </li>
              <li>
                <Link
                  href="/boi-tarot-3-la"
                  className="hover:text-white transition-colors"
                >
                  Bói Tarot 3 lá
                </Link>
              </li>
              <li>
                <Link
                  href="/boi-tarot-5-la"
                  className="hover:text-white transition-colors"
                >
                  Bói Tarot 5 lá
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-6">Thông tin khác</h3>
            <ul className="space-y-4 text-gray-200">
              <li>
                <Link
                  href="/lien-he"
                  className="hover:text-white transition-colors"
                >
                  Liên Hệ
                </Link>
              </li>
              <li>
                <Link
                  href="/chinh-sach"
                  className="hover:text-white transition-colors"
                >
                  Chính sách
                </Link>
              </li>
              <li>
                <Link
                  href="/phan-hoi"
                  className="hover:text-white transition-colors"
                >
                  Phản Hồi
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#542d91] pt-8 flex flex-col md:flex-row justify-center items-center">
          <p className="text-gray-300 text-sm text-center">
            2026 Tarot Guide Online. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
