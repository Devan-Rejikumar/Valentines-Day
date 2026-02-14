import { useEffect, useState } from 'react';
import Confetti from './Confetti';
import FloatingImageHearts from './FloatingImageHearts';

const SLIDES = [
    {
        image: '/images/I.jpeg',
        word: 'I',
    },
    {
        image: '/images/love.jpeg',
        word: 'Love',
    },
    {
        image: '/images/You.jpeg',
        word: 'You',
    },
];

export default function SuccessScreen() {
    const [showScrollHint, setShowScrollHint] = useState(true);

    useEffect(() => {
        // Play a romantic pop sound
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

            const playNote = (freq, startTime, duration) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.3, startTime);
                gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
                osc.start(startTime);
                osc.stop(startTime + duration);
            };

            const now = audioCtx.currentTime;
            playNote(523.25, now, 0.15);
            playNote(659.25, now + 0.12, 0.15);
            playNote(783.99, now + 0.24, 0.15);
            playNote(1046.50, now + 0.36, 0.3);
        } catch (e) {
            // Audio context not available
        }
    }, []);

    // Hide scroll hint after user scrolls
    useEffect(() => {
        const handleScroll = () => {
            setShowScrollHint(false);
        };
        const container = document.querySelector('.success-scroll-container');
        container?.addEventListener('scroll', handleScroll, { once: true });
        return () => container?.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="success-screen-wrapper">
            <Confetti />
            <FloatingImageHearts count={14} />

            <div className="success-scroll-container">
                {/* Scroll-through "I Love You" slides */}
                {SLIDES.map((slide, index) => (
                    <section
                        key={index}
                        className="love-slide"
                    >
                        <div className="love-slide-bg">
                            <img
                                src={slide.image}
                                alt={slide.word}
                                draggable={false}
                            />
                            <div className="love-slide-overlay" />
                        </div>
                        <div className="love-slide-content">
                            <span
                                className="love-slide-word"
                                style={{ animationDelay: `${index * 0.15}s` }}
                            >
                                {slide.word}
                            </span>
                            <span className="love-slide-heart">
                                {['💖', '💗', '💕'][index]}
                            </span>
                        </div>
                    </section>
                ))}

                {/* Final success message */}
                <section className="love-slide love-slide-final">
                    <div className="love-slide-bg love-slide-bg-final">
                        <div className="love-slide-overlay love-slide-overlay-final" />
                    </div>
                    <div className="success-content">
                        <div className="success-emoji">💕</div>
                        <h1 className="success-heading">
                            Yaaay! You just made the best decision ever ❤️😎
                        </h1>
                        <p className="success-subtext">
                            I knew you&apos;d say yes! 🥰
                        </p>
                        <div className="success-hearts">
                            💖 💗 💕 💝 💘
                        </div>
                    </div>
                </section>
            </div>

            {/* Scroll hint arrow */}
            {showScrollHint && (
                <div className="scroll-hint">
                    <span className="scroll-hint-text">Scroll down</span>
                    <span className="scroll-hint-arrow">▼</span>
                </div>
            )}
        </div>
    );
}
