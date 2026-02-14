import { useMemo } from 'react';

export default function FloatingImageHearts({ count = 12 }) {
    const hearts = useMemo(() => {
        return Array.from({ length: count }, (_, i) => {
            const left = Math.random() * 100;
            const size = 40 + Math.random() * 50; // 40px – 90px
            const duration = 10 + Math.random() * 14; // 10s – 24s
            const delay = Math.random() * duration;
            const startRotation = Math.random() * 30 - 15; // -15° to +15°

            return (
                <div
                    key={i}
                    className="image-heart"
                    style={{
                        left: `${left}%`,
                        width: `${size}px`,
                        height: `${size}px`,
                        animationDuration: `${duration}s`,
                        animationDelay: `-${delay}s`,
                        '--start-rotation': `${startRotation}deg`,
                    }}
                    aria-hidden="true"
                >
                    <img
                        src="/images/valentine.jpeg"
                        alt=""
                        draggable={false}
                    />
                </div>
            );
        });
    }, [count]);

    return <div className="floating-hearts floating-image-hearts">{hearts}</div>;
}
