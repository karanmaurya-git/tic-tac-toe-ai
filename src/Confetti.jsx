import { useMemo } from "react";

const COLORS = ["#e8d67f", "#a8e0b0", "#e0a3a3", "#f3f0e4", "#8fc7e8"];

// A lightweight, dependency-free confetti burst. Pure CSS animation,
// pieces are removed from the DOM automatically once the animation ends
// (the component itself unmounts when the end-game modal closes).
export default function Confetti({ count = 60 }) {
  const pieces = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.4,
      duration: 1.8 + Math.random() * 1.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotate: Math.random() * 360,
      drift: (Math.random() - 0.5) * 120,
      size: 6 + Math.random() * 6,
    }));
  }, [count]);

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            backgroundColor: p.color,
            width: `${p.size}px`,
            height: `${p.size * 0.4}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            "--drift": `${p.drift}px`,
            "--rotate": `${p.rotate}deg`,
          }}
        />
      ))}
    </div>
  );
}
