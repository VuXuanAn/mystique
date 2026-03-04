"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale } from "@/types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Languages } from "lucide-react";

const locales: Locale[] = ["vi", "en"];

export default function LanguageSwitcher({
  currentLang,
}: {
  currentLang: Locale;
}) {
  const pathname = usePathname();

  const redirectedPathName = (locale: string) => {
    if (!pathname) return "/";
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/");
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex gap-2 rounded-full border-gray-200"
        >
          <span className="uppercase font-semibold">{currentLang}</span>
          <Languages className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="rounded-xl">
        {locales.map((locale) => (
          <DropdownMenuItem key={locale} asChild>
            <Link
              href={redirectedPathName(locale)}
              className="w-full cursor-pointer flex justify-between items-center"
            >
              {locale === "vi" ? "Tiếng Việt" : "English"}
              {currentLang === locale && (
                <span className="text-[#9b66a5]">✓</span>
              )}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
