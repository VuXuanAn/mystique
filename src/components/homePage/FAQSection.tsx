interface FAQ {
    question: string;
    answer: string;
}

interface FAQSectionProps {
    dict: {
        title: string;
        desc: string;
        items: FAQ[];
    };
}

export default function FAQSection({ dict }: FAQSectionProps) {
    return (
        <section className="max-w-3xl mx-auto mb-16">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-[#361369] mb-4">
                    {dict.title}
                </h2>
                <p className="text-gray-600">
                    {dict.desc}
                </p>
            </div>
            <div className="space-y-4">
                {dict.items.map((faq, index) => (
                    <details
                        key={index}
                        className="group bg-white border border-gray-200 rounded-lg shadow-sm [&_summary::-webkit-details-marker]:hidden"
                    >
                        <summary className="flex cursor-pointer items-center justify-between p-5 font-medium text-gray-900 hover:bg-gray-50 transition-colors rounded-lg">
                            {faq.question}
                            <span className="transition group-open:rotate-180 text-[#542d91]">
                                <svg
                                    fill="none"
                                    height="24"
                                    shapeRendering="geometricPrecision"
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                    viewBox="0 0 24 24"
                                    width="24"
                                >
                                    <path d="M6 9l6 6 6-6"></path>
                                </svg>
                            </span>
                        </summary>
                        <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-page100 pt-4 mt-2">
                            {faq.answer}
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}
