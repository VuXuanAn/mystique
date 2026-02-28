import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
  isCurrent?: boolean;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  lang: string;
}

export default function Breadcrumbs({ items, lang }: BreadcrumbsProps) {
  return (
    <div className="w-full border-b border-[#D9D9D9]">
      <div className="mx-auto max-w-desktop">
        <nav
          aria-label="Breadcrumb"
          className="h-[70px] flex items-center text-sm text-gray-400"
        >
          <ol className="flex items-center space-x-2">
            <li>
              <Link
                href={`/${lang}`}
                className="hover:text-primary hover:opacity-90 flex items-center"
              >
                <Home size={14} className="mr-1" aria-hidden="true" />
                <span>SWAG Help Center</span>
              </Link>
            </li>
            {items.map((item, index) => (
              <li key={index} className="flex items-center space-x-2">
                <ChevronRight size={14} aria-hidden="true" />
                {item.isCurrent || !item.href ? (
                  <span
                    aria-current="page"
                    className="text-primary font-medium"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-primary hover:opacity-90"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
