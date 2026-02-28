import Link from "next/link";
import { FileText } from "lucide-react";
import { Article } from "@/types";
import { generateSlug } from "@/lib/utils";

interface SectionCardProps {
  title: string;
  articles: Article[];
  lang: string;
  sectionId: string;
  viewAllLabel?: string;
}

export default function SectionCard({
  title,
  articles,
  lang,
  sectionId,
  viewAllLabel = "View all articles",
}: SectionCardProps) {
  return (
    <div className="rounded-sm bg-gray-50 p-8 border border-gray-100 flex flex-col h-full">
      <h2 className="mb-6 text-lg font-bold text-gray-800 leading-tight">
        {title}
      </h2>
      <ul className="space-y-5 flex-grow">
        {articles.map((article) => (
          <li key={article.id}>
            <Link
              href={`/${lang}/articles/${article.id}-${generateSlug(article.title)}`}
              className="group flex items-start space-x-3"
            >
              <FileText
                size={18}
                className="mt-0.5 min-w-[18px] text-primary"
              />
              <span className="text-[15px] leading-tight text-gray-700 hover:text-primary hover:opacity-90 transition-colors">
                {article.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Link
          href={`/${lang}/sections/${sectionId}-${generateSlug(title)}`}
          className="inline-block w-full rounded-sm bg-primary py-2.5 text-center text-sm font-medium text-white transition-colors hover:opacity-90"
        >
          {viewAllLabel.replace("articles", `${articles.length} articles`)}
        </Link>
      </div>
    </div>
  );
}
