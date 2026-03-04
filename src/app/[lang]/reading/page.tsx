"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// --- DỮ LIỆU MẪU ---
const TOPICS = [
  { id: "love", title: "Tình yêu", icon: "💖" },
  { id: "career", title: "Sự nghiệp", icon: "🚀" },
  { id: "daily", title: "Hàng ngày", icon: "☀️" },
];

const QUESTIONS: Record<string, string[]> = {
  love: [
    "Người ấy đang nghĩ gì về tôi?",
    "Mối quan hệ này sẽ đi về đâu?",
    "Làm sao để tôi thu hút tình yêu đích thực?",
  ],
  career: [
    "Tôi có nên chuyển việc lúc này không?",
    "Làm sao để vượt qua khó khăn trong công việc hiện tại?",
    "Tiềm năng phát triển sự nghiệp của tôi trong năm nay?",
  ],
  daily: [
    "Thông điệp vũ trụ dành cho tôi hôm nay là gì?",
    "Tôi cần tập trung vào điều gì hôm nay?",
    "Năng lượng tổng quan của ngày hôm nay?",
  ],
};

const MOCK_CARDS = [
  {
    name: "The Fool",
    img: "Chàng Ngốc",
    meaning:
      "Khởi đầu mới, sự ngây thơ, niềm tin vào vũ trụ. Hãy dấn bước vào hành trình.",
  },
  {
    name: "The Magician",
    img: "Ảo Thuật Gia",
    meaning:
      "Bạn có đủ mọi nguồn lực trong tay để biến ước mơ thành hiện thực.",
  },
  {
    name: "The High Priestess",
    img: "Nữ Tư Tế",
    meaning:
      "Hãy lắng nghe trực giác và tiếng nói bên trong bạn. Mọi câu trả lời đều nằm ở đó.",
  },
  {
    name: "The Lovers",
    img: "Tình Nhân",
    meaning:
      "Sự hòa hợp, những lựa chọn quan trọng từ trái tim và sự gắn kết sâu sắc.",
  },
  {
    name: "The Chariot",
    img: "Cỗ Xe",
    meaning: "Sự quyết tâm, kiểm soát và tiến lên phía trước bất chấp rào cản.",
  },
  {
    name: "Ace of Wands",
    img: "Ace of Wands",
    meaning: "Cảm hứng bùng nổ, một ý tưởng mới hoặc đam mê rực cháy.",
  },
  {
    name: "Ten of Cups",
    img: "10 Cups",
    meaning:
      "Niềm vui trọn vẹn, sự bình yên trong gia đình và các mối quan hệ.",
  },
  {
    name: "Three of Swords",
    img: "3 Swords",
    meaning: "Nỗi buồn, sự tổn thương cần được chữa lành để bước tiếp.",
  },
];

const POSITIONS = ["Hiện tại", "Thử thách", "Quá khứ", "Tương lai", "Kết quả"];

type ShufflePhase = "idle" | "gathering" | "shuffling" | "spreading";

export default function TarotReading() {
  const [step, setStep] = useState(1);
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");

  const [shufflePhase, setShufflePhase] = useState<ShufflePhase>("idle");
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [drawnCards, setDrawnCards] = useState<any[]>([]);

  const deckSize = 78;

  const handleShuffle = () => {
    setShufflePhase("gathering");

    // Phase 1: Gathering (Move to center) - 0.8s
    setTimeout(() => {
      setShufflePhase("shuffling");

      // Phase 2: Shuffling (Fanning left/right) - 2s
      setTimeout(() => {
        setShufflePhase("spreading");
      }, 2000);
    }, 800);
  };

  const handleSelectCard = (index: number) => {
    if (selectedIndices.length >= 5 || selectedIndices.includes(index)) return;

    const newSelection = [...selectedIndices, index];
    setSelectedIndices(newSelection);

    if (newSelection.length === 5) {
      const shuffledMock = [...MOCK_CARDS].sort(() => 0.5 - Math.random());
      const finalCards = shuffledMock.slice(0, 5);
      setDrawnCards(finalCards);
      setTimeout(() => setStep(4), 1000);
    }
  };

  const resetReading = () => {
    setStep(1);
    setShufflePhase("idle");
    setSelectedIndices([]);
    setDrawnCards([]);
  };

  return (
    <div className="container mx-auto px-4 py-12 mt-10 min-h-[70vh]">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes gather {
          0% { transform: translate(var(--start-x), var(--start-y)) rotate(var(--start-rotate)); opacity: 0; }
          100% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
        }
        
        @keyframes shuffle-fan {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-120px) rotate(-10deg); }
          50% { transform: translateX(0); }
          75% { transform: translateX(120px) rotate(10deg); }
        }

        .animate-gather { animation: gather 0.8s ease-out forwards; }
        .animate-shuffle-fan { animation: shuffle-fan 0.5s ease-in-out infinite; }
        
        .card-perspective { perspective: 1000px; }
        
        /* Custom scrollbar for horizontal spread */
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />



      {step === 1 && (
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <h2 className="text-3xl font-bold text-[#361369] mb-4">
            Bạn muốn hỏi về điều gì?
          </h2>
          <p className="text-gray-600 mb-10 max-w-lg mx-auto leading-relaxed">
            Tập trung vào vấn ĐỀ cần hỏi để thu hút năng lượng tốt nhất từ các lá bài.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOPICS.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTopic(t.id);
                  setStep(2);
                }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md border-2 border-transparent hover:border-[#542d91] transition-all flex flex-col items-center group"
              >
                <span className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {t.icon}
                </span>
                <span className="text-xl font-bold text-gray-800">
                  {t.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="max-w-2xl mx-auto animate-fade-in">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#361369]">
              Chọn một câu hỏi bạn đang trăn trở
            </h2>
          </div>
          <div className="space-y-4">
            {QUESTIONS[topic]?.map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuestion(q);
                  setStep(3);
                }}
                className="w-full text-left bg-white p-5 rounded-xl border border-gray-200 hover:border-[#542d91] hover:bg-[#f8f5fd] transition-colors shadow-sm text-gray-700 text-lg"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="max-w-6xl mx-auto text-center animate-fade-in">
          <h2 className="text-2xl font-bold text-[#361369] mb-2 uppercase tracking-wide">
            Tập trung vào câu hỏi của bạn
          </h2>
          <p className="text-gray-600 mb-8 italic">"{question}"</p>

          <div className="relative mb-8 min-h-[500px] flex flex-col items-center justify-center overflow-hidden">
            {shufflePhase === "idle" && (
              <div
                className="relative w-32 h-48 cursor-pointer hover:-translate-y-2 transition-transform duration-300 group"
                onClick={handleShuffle}
              >
                <div className="absolute inset-0 bg-[#361369] rounded-xl border-2 border-[#cda434] shadow-lg transform rotate-[-5deg] group-hover:rotate-[-8deg] transition-transform"></div>
                <div className="absolute inset-0 bg-[#361369] rounded-xl border-2 border-[#cda434] shadow-lg transform rotate-[3deg] group-hover:rotate-[6deg] transition-transform"></div>
                <div className="absolute inset-0 bg-[#542d91] rounded-xl border-2 border-[#cda434] shadow-xl flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
                  <span className="text-[#cda434] text-4xl">✨</span>
                </div>
                <p className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-max text-[#542d91] font-bold animate-pulse text-lg">
                  Nhấn để bắt đầu xào bài
                </p>
              </div>
            )}

            {(shufflePhase === "gathering" || shufflePhase === "shuffling") && (
              <div className="relative w-32 h-48">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className={`absolute inset-0 bg-[#542d91] rounded-xl border-2 border-[#cda434] shadow-md
                      ${shufflePhase === "gathering" ? "animate-gather" : "animate-shuffle-fan"}
                    `}
                    style={{
                      zIndex: i,
                      // Random start position for gathering phase
                      "--start-x": `${(Math.random() - 0.5) * 1000}px`,
                      "--start-y": `${(Math.random() - 0.5) * 800}px`,
                      "--start-rotate": `${(Math.random() - 0.5) * 360}deg`,
                      animationDelay: `${i * 0.03}s`,
                    } as React.CSSProperties}
                  >
                    <div className="w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] rounded-md"></div>
                  </div>
                ))}
              </div>
            )}

            {shufflePhase === "spreading" && (
              <div className="w-full animate-fade-in">
                <div className="flex flex-col gap-6 py-8 px-4">
                  {/* Two rows of cards */}
                  {[0, 1].map((row) => (
                    <div key={row} className="flex justify-center overflow-x-auto scrollbar-hide py-4 px-10">
                      {Array.from({ length: deckSize / 2 }).map((_, i) => {
                        const globalIndex = row * (deckSize / 2) + i;
                        const isSelected = selectedIndices.includes(globalIndex);
                        const selectionOrder = selectedIndices.indexOf(globalIndex) + 1;

                        return (
                          <div
                            key={globalIndex}
                            onClick={() => handleSelectCard(globalIndex)}
                            className={`
                              relative flex-shrink-0 w-20 h-32 md:w-24 md:h-36 rounded-lg border border-[#cda434] bg-[#542d91] shadow-md cursor-pointer transition-all duration-300
                              ${i !== 0 ? "-ml-14 md:-ml-18" : ""} 
                              ${isSelected ? "-translate-y-8 z-50 border-4 border-white shadow-2xl" : "hover:-translate-y-4 hover:z-40"}
                            `}
                          >
                            <div className="w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] rounded-md"></div>
                            {isSelected && (
                              <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#cda434] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md border-2 border-white">
                                {selectionOrder}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-center">
                  <p className="text-[#542d91] font-bold text-xl mb-4">
                    Đã chọn: <span className="text-[#cda434] text-2xl">{selectedIndices.length}</span> / 5 lá
                  </p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <div
                        key={num}
                        className={`w-12 h-16 rounded-md border-2 ${selectedIndices.length >= num ? "border-[#542d91] bg-purple-50" : "border-dashed border-gray-300"} flex items-center justify-center transition-colors`}
                      >
                        {selectedIndices.length >= num ? (
                          <span className="text-[#542d91] font-bold">✓</span>
                        ) : (
                          <span className="text-gray-300 text-sm font-medium">{num}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {step === 4 && drawnCards.length === 5 && (
        <div className="max-w-6xl mx-auto animate-fade-in">
          <div className="text-center mb-10">
            <span className="text-sm font-bold text-[#542d91] uppercase tracking-wider">
              Câu hỏi của bạn
            </span>
            <p className="text-2xl text-gray-800 font-medium mt-2">
              "{question}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
            {drawnCards.map((card, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-sm border border-purple-50 hover:shadow-md transition-shadow"
              >
                <span className="bg-[#542d91] text-white text-[10px] font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-tighter">
                  {POSITIONS[idx]}
                </span>
                <div className="w-full aspect-[2/3] bg-purple-50 rounded-xl shadow-inner border border-purple-100 flex items-center justify-center mb-4 p-2">
                  <div className="w-full h-full bg-white rounded-lg flex items-center justify-center text-[#542d91] font-bold text-center p-2 text-sm shadow-sm">
                    {card.img}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-center text-lg">
                  {card.name}
                </h3>
                <p className="text-sm text-gray-600 text-center leading-relaxed">
                  {card.meaning}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <button
              onClick={resetReading}
              className="bg-[#542d91] hover:bg-[#361369] text-white font-bold py-3 px-10 rounded-xl transition-all shadow-lg hover:shadow-purple-900/20 active:scale-95"
            >
              Trải bài mới
            </button>
            <Link
              href="/"
              className="bg-white border-2 border-purple-100 hover:border-purple-200 text-[#542d91] font-bold py-3 px-10 rounded-xl transition-all active:scale-95"
            >
              Về trang chủ
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
