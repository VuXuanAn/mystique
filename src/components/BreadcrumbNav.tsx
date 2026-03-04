"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Locale } from "@/types";

const labels: Record<string, Record<string, string>> = {
    vi: {
        home: "Trang chủ",
        reading: "Trải Bài Tarot",
        "meaning-card": "Ý nghĩa các lá bài",
        "cac-la-bai": "Ý nghĩa các lá bài",
        "landingPage": "Landing Page",
    },
    en: {
        home: "Home",
        reading: "Tarot Reading",
        "meaning-card": "Card Meanings",
        "cac-la-bai": "Card Meanings",
        "landingPage": "Landing Page",
    },
};

export default function BreadcrumbNav({ lang }: { lang: Locale }) {
    const pathname = usePathname();

    // Remove trailing slash and filter out empty segments
    const segments = pathname.split("/").filter(Boolean);

    // segments[0] is typically the language (e.g., 'vi', 'en')
    // If it's a landing page (just the language segment or root), don't show breadcrumbs
    // Also check if the second segment is 'landingPage' specifically (if that's how it's structured)
    if (segments.length <= 1 || segments[1] === "landingPage") {
        return null;
    }

    const breadcrumbItems = [];
    let currentPath = `/${segments[0]}`; // Base path with current language from URL

    // Add Home
    breadcrumbItems.push({
        label: labels[lang]?.home || labels.en.home,
        href: currentPath,
    });

    // Add the rest of the segments (skipping the language segment)
    for (let i = 1; i < segments.length; i++) {
        const segment = segments[i];
        currentPath += `/${segment}`;

        let label = labels[lang]?.[segment] || labels.en?.[segment] || segment;

        // Capitalize and format label if not found in mapping
        if (label === segment) {
            label = segment
                .charAt(0)
                .toUpperCase() +
                segment.slice(1).replace(/-/g, " ");
        }

        breadcrumbItems.push({
            label,
            href: i === segments.length - 1 ? undefined : currentPath,
        });
    }

    return (
        <div className="container mx-auto px-4 py-4 mt-4">
            <Breadcrumb>
                <BreadcrumbList>
                    {breadcrumbItems.map((item, index) => (
                        <React.Fragment key={index}>
                            <BreadcrumbItem>
                                {item.href ? (
                                    <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
                                ) : (
                                    <BreadcrumbPage className="font-medium text-[#542d91]">
                                        {item.label}
                                    </BreadcrumbPage>
                                )}
                            </BreadcrumbItem>
                            {index < breadcrumbItems.length - 1 && <BreadcrumbSeparator />}
                        </React.Fragment>
                    ))}
                </BreadcrumbList>
            </Breadcrumb>
        </div>
    );
}
