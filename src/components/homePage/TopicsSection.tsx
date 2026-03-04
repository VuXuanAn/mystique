import Link from "next/link";

interface Topic {
    title: string;
    desc: string;
    icon: string;
    link: string;
}

interface TopicsSectionProps {
    dict: {
        title: string;
        desc: string;
        items: Topic[];
    };
}

export default function TopicsSection({ dict }: TopicsSectionProps) {
    return (
        <section className="mb-24">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-[#361369] mb-4">
                    {dict.title}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    {dict.desc}
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {dict.items.map((topic, index) => (
                    <Link href={topic.link} key={index} className="group">
                        <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 h-full flex flex-col">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform origin-left">
                                {topic.icon}
                            </div>
                            <h3 className="font-bold text-xl mb-3 text-gray-800">
                                {topic.title}
                            </h3>
                            <p className="text-gray-600 text-sm flex-grow">{topic.desc}</p>
                            <div className="mt-6 text-[#542d91] font-medium text-sm flex items-center">
                                {/* Fixed "See details" text for now, could also be localized */}
                                Xem chi tiết{" "}
                                <span className="ml-2 group-hover:translate-x-1 transition-transform">
                                    →
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
