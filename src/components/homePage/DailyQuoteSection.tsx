"use client";

import { useState, useEffect } from "react";

const quotes = [
    {
        text: "Vũ trụ luôn có cách dẫn lối, ngay cả khi bạn cảm thấy mình đang lạc bước.",
        author: "Mystique",
    },
    {
        text: "Mỗi lá bài là một tấm gương phản chiếu chính tâm hồn bạn.",
        author: "Tarot Wisdom",
    },
    {
        text: "Sự im lặng đôi khi là câu trả lời mạnh mẽ nhất mà bạn cần.",
        author: "Inner Voice",
    },
    {
        text: "Hãy tin vào trực giác của mình, nó biết những điều mà lý trí chưa thể hiểu.",
        author: "Oracle",
    },
    {
        text: "Năng lượng bạn tỏa ra là những gì bạn thu hút về phía mình.",
        author: "Universe",
    },
    {
        text: "Tương lai không được định sẵn, nó được tạo ra bởi những lựa chọn của bạn ngày hôm nay.",
        author: "Destiny",
    },
];

export default function DailyQuoteSection() {
    const [quote, setQuote] = useState(quotes[0]);

    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex]);
    }, []);

    const refreshQuote = () => {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * quotes.length);
        } while (quotes[newIndex].text === quote.text);
        setQuote(quotes[newIndex]);
    };

    return (
        <section className="mb-24 flex flex-col items-center justify-center py-12 px-6 bg-gradient-to-r from-[#542d91] to-[#361369] rounded-3xl text-white shadow-2xl relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-400 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-400 rounded-full blur-3xl opacity-10"></div>

            <div className="relative z-10 text-center max-w-2xl">
                <span className="text-yellow-400 text-4xl mb-6 block">✨</span>
                <h2 className="text-xl md:text-2xl font-serif italic mb-6 leading-relaxed">
                    "{quote.text}"
                </h2>
                <div className="w-12 h-1 bg-yellow-400 mx-auto mb-4"></div>
                <p className="text-purple-200 uppercase tracking-widest text-sm font-semibold">
                    — {quote.author} —
                </p>

                <button
                    onClick={refreshQuote}
                    className="mt-8 text-xs text-purple-200 hover:text-white transition-colors border border-purple-400/30 hover:border-purple-300 rounded-full px-4 py-2 flex items-center gap-2 mx-auto"
                >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Nhận thêm thông điệp
                </button>
            </div>
        </section>
    );
}
