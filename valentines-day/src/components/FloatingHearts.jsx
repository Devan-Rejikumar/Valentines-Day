import { useMemo } from 'react';

const HEART_CHARS = ['❤️', '💕', '💖', '💗', '💓', '💘', '💝', '🩷', '♥️'];

export default function FloatingHearts({ count = 20 }) {
    const hearts = useMemo(() => {
        return Array.from({ length: count }, (_, i) => {
            const left = Math.random() * 100;
            const size = 16 + Math.random() * 24;
            const duration = 8 + Math.random() * 12;
            const delay = Math.random() * duration;
            const char = HEART_CHARS[Math.floor(Math.random() * HEART_CHARS.length)];

            return (
                <span
                    key={i}
                    className="heart"
                    style={{
                        left: `${left}%`,
                        fontSize: `${size}px`,
                        animationDuration: `${duration}s`,
                        animationDelay: `-${delay}s`,
                    }}
                    aria-hidden="true"
                >
                    {char}
                </span>
            );
        });
    }, [count]);

    return <div className="floating-hearts">{hearts}</div>;
}
