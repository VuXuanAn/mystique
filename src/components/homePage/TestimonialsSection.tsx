interface Testimonial {
    name: string;
    role: string;
    content: string;
    rating: number;
}

interface TestimonialsSectionProps {
    dict: {
        title: string;
        desc: string;
        items: Testimonial[];
    };
}

export default function TestimonialsSection({
    dict,
}: TestimonialsSectionProps) {
    return (
        <section className="mb-24 bg-[#f8f5fd] py-16 px-6 md:px-12 rounded-3xl">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-[#361369] mb-4">
                    {dict.title}
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    {dict.desc}
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {dict.items.map((review, index) => (
                    <div
                        key={index}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-[#ede7f6] relative"
                    >
                        {/* Icon Quote nhạt ở background */}
                        <div className="absolute top-4 right-6 text-6xl text-[#ede7f6] font-serif leading-none">
                            "
                        </div>

                        {/* Render số sao (Rating) */}
                        <div className="flex text-yellow-400 mb-4">
                            {[...Array(review.rating)].map((_, i) => (
                                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                            ))}
                        </div>

                        <p className="text-gray-700 italic mb-6 relative z-10">
                            "{review.content}"
                        </p>

                        <div className="flex items-center mt-auto">
                            {/* Avatar Placeholder */}
                            <div className="w-12 h-12 bg-[#542d91] rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                                {review.name.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">{review.name}</h4>
                                <p className="text-sm text-gray-500">{review.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
