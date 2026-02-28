import Link from "next/link";
import { Locale } from "@/types";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8">
      <img src="/logo.png" alt="" />
    </div>
    <div className="flex gap-2 leading-[1] tracking-widest text-purple-900 ">
      <span className="text-sm font-bold bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent my-auto">
        Mystique
      </span>
    </div>
  </div>
);

export default async function Header({ lang }: { lang: Locale }) {
  return (
    <header className=" w-full flex justify-center pt-8 px-4 z-50 fixed left-0">
      <div className="flex w-full max-w-4xl items-center justify-between rounded-full bg-white px-8 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50">
        <Link href={`/${lang}`}>
          <Logo />
        </Link>

        <nav className="flex items-center gap-8 text-[15px] font-medium text-gray-600">
          <Link
            href={`/${lang}/trai-bai`}
            className="hover:text-[#9b66a5] transition-colors"
          >
            Trải Bài Tarot
          </Link>
        </nav>
      </div>
    </header>
  );
}
