"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LanguageSwitcher({ currentLang }: { currentLang: string }) {
    const pathname = usePathname();

    const getTargetUrl = (targetLang: string) => {
        if (!pathname) return `/${targetLang}`;
        const segments = pathname.split("/");
        if (segments.length > 1) {
            segments[1] = targetLang; // assuming URLs always start with `/[lang]`
        }
        // Strip slug from sections/categories/articles to let the target page redirect to its correct localized slug
        if (segments.length >= 4 && ["categories", "sections", "articles"].includes(segments[2])) {
            const idMatch = segments[3].match(/^(\d+)/);
            if (idMatch) {
                segments[3] = idMatch[1];
            }
        }
        return segments.join("/");
    };

    return (
        <div className="flex flex-col space-y-2">
            <Link
                href={getTargetUrl("en")}
                aria-label="Switch to English"
                className={`flex w-full min-w-[140px] items-center justify-between rounded border px-4 py-2 text-sm transition-colors ${currentLang === "en"
                    ? "border-primary bg-primary/5 text-primary font-medium"
                    : "border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
                    }`}
            >
                English (US)
            </Link>
            <Link
                href={getTargetUrl("zh")}
                aria-label="Switch to Traditional Chinese"
                className={`flex w-full min-w-[140px] items-center justify-between rounded border px-4 py-2 text-sm transition-colors ${currentLang === "zh"
                    ? "border-primary bg-primary/5 text-primary font-medium"
                    : "border-gray-300 bg-white hover:bg-gray-50 text-gray-700"
                    }`}
            >
                中文 (繁體)
            </Link>
        </div>
    );
}
