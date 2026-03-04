import React, { useMemo } from 'react';

interface Point {
    x: number;
    y: number;
}

interface ConstellationData {
    name: string;
    points: Point[];
    lines: [number, number][];
}

const CONSTELLATIONS: ConstellationData[] = [
    {
        name: 'Bạch Dương',
        points: [{ x: 10, y: 50 }, { x: 40, y: 30 }, { x: 70, y: 40 }, { x: 90, y: 70 }],
        lines: [[0, 1], [1, 2], [2, 3]]
    },
    {
        name: 'Kim Ngưu',
        points: [{ x: 10, y: 10 }, { x: 30, y: 40 }, { x: 50, y: 50 }, { x: 80, y: 40 }, { x: 90, y: 10 }, { x: 60, y: 80 }],
        lines: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5]]
    },
    {
        name: 'Song Tử',
        points: [{ x: 20, y: 20 }, { x: 20, y: 80 }, { x: 50, y: 80 }, { x: 80, y: 80 }, { x: 80, y: 20 }, { x: 50, y: 20 }],
        lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2], [0, 5]]
    },
    {
        name: 'Cự Giải',
        points: [{ x: 50, y: 50 }, { x: 50, y: 20 }, { x: 20, y: 80 }, { x: 80, y: 80 }],
        lines: [[0, 1], [0, 2], [0, 3]]
    },
    {
        name: 'Sư Tử',
        points: [{ x: 90, y: 80 }, { x: 60, y: 80 }, { x: 40, y: 60 }, { x: 40, y: 40 }, { x: 60, y: 20 }, { x: 80, y: 20 }, { x: 95, y: 45 }],
        lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]]
    },
    {
        name: 'Xử Nữ',
        points: [{ x: 10, y: 60 }, { x: 30, y: 50 }, { x: 50, y: 70 }, { x: 70, y: 50 }, { x: 90, y: 60 }, { x: 50, y: 90 }, { x: 40, y: 30 }],
        lines: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [1, 6]]
    },
    {
        name: 'Thiên Bình',
        points: [{ x: 50, y: 20 }, { x: 20, y: 50 }, { x: 50, y: 80 }, { x: 80, y: 50 }],
        lines: [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]]
    },
];

const generateStars = (n: number) => {
    let value = `${Math.floor(Math.random() * 2000)}px ${Math.floor(Math.random() * 2000)}px var(--star-color)`;
    for (let i = 2; i <= n; i++) {
        value += `, ${Math.floor(Math.random() * 2000)}px ${Math.floor(Math.random() * 2000)}px var(--star-color)`;
    }
    return value;
};

const FloatingConstellation = ({ data, style }: { data: ConstellationData, style: React.CSSProperties }) => {
    return (
        <div className="absolute pointer-events-none animate-float-slow drop-shadow-[0_0_8px_rgba(129,140,248,0.2)] dark:drop-shadow-[0_0_12px_rgba(165,180,252,0.15)]" style={style}>
            <svg width="100" height="100" viewBox="0 0 100 100" className="overflow-visible">
                {/* Lines */}
                {data.lines.map(([start, end], i) => (
                    <line
                        key={i}
                        x1={data.points[start].x}
                        y1={data.points[start].y}
                        x2={data.points[end].x}
                        y2={data.points[end].y}
                        className="stroke-indigo-400/40 dark:stroke-indigo-300/20"
                        strokeWidth="1"
                    />
                ))}
                {/* Points (Stars) */}
                {data.points.map((p, i) => (
                    <circle
                        key={i}
                        cx={p.x}
                        cy={p.y}
                        r="2"
                        className="fill-indigo-600/60 dark:fill-indigo-100/50 animate-pulse animate-star-drift-subtle"
                        style={{
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${3 + Math.random() * 2}s`,
                            '--star-x': `${Math.random() * 4 - 2}px`,
                            '--star-y': `${Math.random() * 4 - 2}px`
                        } as React.CSSProperties}
                    />
                ))}
            </svg>
        </div>
    );
};

export default function ConstellationBackground({ children }: { children: React.ReactNode }) {
    const starsSmall = useMemo(() => generateStars(700), []);
    const starsMedium = useMemo(() => generateStars(200), []);
    const starsBig = useMemo(() => generateStars(100), []);

    const constellations = useMemo(() => {
        return Array.from({ length: 12 }).map((_, i) => ({
            data: CONSTELLATIONS[i % CONSTELLATIONS.length],
            style: {
                left: `${Math.random() * 85}%`,
                top: `${Math.random() * 85}%`,
                transform: `scale(${0.8 + Math.random() * 0.8}) rotate(${Math.random() * 360}deg)`,
                animationDelay: `${Math.random() * -20}s`,
                animationDuration: `${30 + Math.random() * 40}s`,
                '--drift-x1': `${Math.random() * 100 - 50}px`,
                '--drift-y1': `${Math.random() * 100 - 50}px`,
                '--drift-x2': `${Math.random() * 100 - 50}px`,
                '--drift-y2': `${Math.random() * 100 - 50}px`,
                '--drift-x3': `${Math.random() * 100 - 50}px`,
                '--drift-y3': `${Math.random() * 100 - 50}px`,
            }
        }));
    }, []);

    return (
        <div className="relative min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-colors duration-700 [--star-color:#6366f1] dark:[--star-color:#ffffff]">
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes animStar {
                    from { transform: translateY(0px); }
                    to { transform: translateY(-2000px); }
                }
                @keyframes float-slow {
                    0%, 100% { transform: translate(0, 0) rotate(var(--base-rotate, 0deg)); }
                    25% { transform: translate(var(--drift-x1, 20px), var(--drift-y1, -25px)) rotate(calc(var(--base-rotate, 0deg) + 2deg)); }
                    50% { transform: translate(var(--drift-x2, -10px), var(--drift-y2, -15px)) rotate(calc(var(--base-rotate, 0deg) - 1deg)); }
                    75% { transform: translate(var(--drift-x3, 15px), var(--drift-y3, 10px)) rotate(calc(var(--base-rotate, 0deg) + 1.5deg)); }
                }
                @keyframes star-drift-subtle {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(var(--star-x, 1px), var(--star-y, -1px)); }
                }
                .animate-float-slow {
                    animation: float-slow linear infinite;
                }
                .animate-star-drift-subtle {
                    animation: star-drift-subtle ease-in-out infinite;
                }
                .stars-layer {
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    background: transparent;
                }
            `}} />

            {/* Background Layers - Fixed */}
            <div className="fixed inset-0 pointer-events-none z-0">
                {/* Gradient */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_#e0e7ff_0%,_#f8fafc_100%)] dark:bg-[radial-gradient(ellipse_at_bottom,_#1b2735_0%,_#090a0f_100%)] opacity-80 dark:opacity-90 transition-all duration-1000"></div>

                {/* Parallax Stars */}
                <div className="absolute inset-0 overflow-hidden">
                    {/* Layer 1: Small */}
                    <div
                        className="stars-layer w-[1px] h-[1px] opacity-40 dark:opacity-50"
                        style={{
                            boxShadow: starsSmall,
                            animation: 'animStar 50s linear infinite'
                        }}
                    >
                        <div className="absolute w-[1px] h-[1px]" style={{ boxShadow: starsSmall, top: '2000px' }} />
                    </div>

                    {/* Layer 2: Medium */}
                    <div
                        className="stars-layer w-[2px] h-[2px] opacity-30 dark:opacity-40"
                        style={{
                            boxShadow: starsMedium,
                            animation: 'animStar 100s linear infinite'
                        }}
                    >
                        <div className="absolute w-[2px] h-[2px]" style={{ boxShadow: starsMedium, top: '2000px' }} />
                    </div>



                    {/* Layer 3: Big */}
                    <div
                        className="stars-layer w-[3px] h-[3px] opacity-20 dark:opacity-30"
                        style={{
                            boxShadow: starsBig,
                            animation: 'animStar 150s linear infinite'
                        }}
                    >
                        <div className="absolute w-[3px] h-[3px]" style={{ boxShadow: starsBig, top: '2000px' }} />
                    </div>
                </div>

                {/* Connected Constellations Layer */}
                <div className="absolute inset-0 overflow-hidden">
                    {constellations.map((inst, i) => (
                        <FloatingConstellation
                            key={i}
                            data={inst.data}
                            style={{
                                ...inst.style,
                                '--base-rotate': inst.style.transform.match(/rotate\((.*)deg\)/)?.[1] + 'deg'
                            } as React.CSSProperties}
                        />
                    ))}
                </div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
                {children}
            </div>
        </div>
    );
}