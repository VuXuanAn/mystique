import Link from "next/link";
import { Locale } from "@/types";

interface HeroSectionProps {
    lang: Locale;
    dict: {
        title: string;
        p1: string;
        p2_start: string;
        p2_end: string;
        cta: string;
    };
}

export default function HeroSection({ lang, dict }: HeroSectionProps) {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-24">
            <div className="w-full md:w-5/6 mx-auto">
                <h1 className="text-left font-bold text-4xl text-[#361369] mb-8">
                    {dict.title}
                </h1>
                <p className="text-gray-700 leading-relaxed mb-4">
                    {dict.p1}
                </p>
                <p className="text-gray-700 leading-relaxed">
                    {dict.p2_start}
                    <strong>{dict.title}</strong>{dict.p2_end}
                </p>
                <Link href={`/${lang}/reading`} className="group block w-fit">
                    <button className="mt-8 bg-[#542d91] hover:bg-[#361369] text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-lg">
                        {dict.cta}
                    </button>
                </Link>
            </div>

            <div className="relative rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
                {/* Ánh sáng ma thuật phía sau */}
                <div className="absolute w-64 h-64 bg-purple-400 rounded-full blur-[80px] opacity-30 z-0"></div>

                {/* Các ngôi sao lấp lánh xung quanh */}
                <div className="absolute top-12 left-16 text-[#cda434] text-3xl star z-0">
                    ✦
                </div>
                <div className="absolute top-24 right-20 text-purple-300 text-2xl star star-delay-1 z-0">
                    ✨
                </div>
                <div className="absolute bottom-20 left-20 text-[#cda434] text-xl star star-delay-2 z-0">
                    ✦
                </div>
                <div className="absolute bottom-28 right-24 text-yellow-200 text-4xl star star-delay-3 z-0">
                    ✧
                </div>
                <div className="absolute top-1/2 left-8 text-purple-400 text-2xl star star-delay-4 z-0">
                    ✦
                </div>
                <div className="absolute top-1/3 right-8 text-[#cda434] text-lg star star-delay-2 z-0">
                    ✨
                </div>

                {/* Lá bài bên trái */}
                <div className="card-left absolute w-28 h-44 md:w-40 md:h-64 rounded-xl border-2 border-[#cda434] bg-[#542d91] shadow-xl flex items-center justify-center p-2 z-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
                    <div className="w-full h-full border border-[#cda434]/50 rounded-lg flex items-center justify-center">
                        <span className="text-[#cda434] text-opacity-50 text-3xl">✦</span>
                    </div>
                </div>

                {/* Lá bài bên phải */}
                <div className="card-right absolute w-28 h-44 md:w-40 md:h-64 rounded-xl border-2 border-[#cda434] bg-[#542d91] shadow-xl flex items-center justify-center p-2 z-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
                    <div className="w-full h-full border border-[#cda434]/50 rounded-lg flex items-center justify-center">
                        <span className="text-[#cda434] text-opacity-50 text-3xl">✦</span>
                    </div>
                </div>

                {/* Lá bài ở giữa (Nổi lên trên cùng) */}
                <div className="card-center absolute w-32 h-48 md:w-44 md:h-72 rounded-xl border-2 border-[#cda434] bg-[#542d91] shadow-2xl flex items-center justify-center p-2 z-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
                    <div className="w-full h-full border border-[#cda434] rounded-lg flex flex-col items-center justify-center gap-2">
                        <span className="text-[#cda434] text-4xl">✨</span>
                        <span className="text-[#cda434] font-serif text-sm tracking-widest">
                            TAROT
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
