import { useState, useCallback, useRef } from 'react';
import FloatingHearts from './components/FloatingHearts';
import FloatingImageHearts from './components/FloatingImageHearts';
import SuccessScreen from './components/SuccessScreen';
import './App.css';

const FUNNY_MESSAGES = [
  'Are you sure? 🤨',
  'Think again 😏',
  'That button seems broken… 🔧',
  'Nice try 😂',
  "You can't escape love! 💘",
];

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noAttempts, setNoAttempts] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);
  const [funnyMessage, setFunnyMessage] = useState('');
  const [noDisabled, setNoDisabled] = useState(false);
  const [noStyle, setNoStyle] = useState({});
  const [isRunaway, setIsRunaway] = useState(false);
  const noRef = useRef(null);

  const moveNoButton = useCallback(() => {
    if (noDisabled) return;

    const newAttempts = noAttempts + 1;
    setNoAttempts(newAttempts);

    // Show funny message
    const msgIndex = Math.min(newAttempts - 1, FUNNY_MESSAGES.length - 1);
    setFunnyMessage(FUNNY_MESSAGES[msgIndex]);

    // Grow Yes, shrink No
    setYesScale((prev) => Math.min(prev + 0.15, 2.2));
    setNoScale((prev) => Math.max(prev - 0.08, 0.5));

    if (newAttempts >= 5) {
      // Disable the No button after 5 attempts
      setNoDisabled(true);
      setFunnyMessage("Okay, that button is officially broken now 😂💀");
      setNoStyle({});
      setIsRunaway(false);
      return;
    }

    // Move the No button to a random visible position (mobile-safe + notch-safe)
    const viewport = window.visualViewport;
    const viewportW = viewport?.width ?? window.innerWidth;
    const viewportH = viewport?.height ?? window.innerHeight;
    const viewportLeft = viewport?.offsetLeft ?? 0;
    const viewportTop = viewport?.offsetTop ?? 0;

    const rootStyles = getComputedStyle(document.documentElement);
    const safeTop = Number.parseFloat(rootStyles.getPropertyValue('--safe-top')) || 0;
    const safeRight = Number.parseFloat(rootStyles.getPropertyValue('--safe-right')) || 0;
    const safeBottom = Number.parseFloat(rootStyles.getPropertyValue('--safe-bottom')) || 0;
    const safeLeft = Number.parseFloat(rootStyles.getPropertyValue('--safe-left')) || 0;

    const rect = noRef.current?.getBoundingClientRect();
    const btnW = rect?.width ?? 140;
    const btnH = rect?.height ?? 50;

    const margin = 12;
    const minX = viewportLeft + margin + safeLeft;
    const maxX = viewportLeft + viewportW - btnW - margin - safeRight;
    const minY = viewportTop + margin + safeTop;
    const maxY = viewportTop + viewportH - btnH - margin - safeBottom;

    const clampedMaxX = Number.isFinite(maxX) ? Math.max(minX, maxX) : minX;
    const clampedMaxY = Number.isFinite(maxY) ? Math.max(minY, maxY) : minY;

    const randomX = minX + Math.random() * (clampedMaxX - minX);
    const randomY = minY + Math.random() * (clampedMaxY - minY);

    setIsRunaway(true);
    setNoStyle({
      left: `${randomX}px`,
      top: `${randomY}px`,
    });
  }, [noAttempts, noDisabled]);

  const handleYes = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <>
        <FloatingHearts count={30} />
        <FloatingImageHearts count={10} />
        <SuccessScreen />
      </>
    );
  }

  return (
    <>
      <FloatingHearts />
      <FloatingImageHearts count={8} />
      <main className="valentine-card" id="valentine-card">
        <h1 className="valentine-heading">
          Will you be my Valentine? ❤️
        </h1>
        <p className="valentine-subtitle">
          Choose wisely… there&apos;s only one right answer 😉
        </p>

        {funnyMessage && (
          <p className="funny-message" key={funnyMessage}>
            {funnyMessage}
          </p>
        )}

        <div className="buttons-container">
          <button
            id="btn-yes"
            className="btn btn-yes"
            onClick={handleYes}
            style={{ transform: `scale(${yesScale})` }}
          >
            Yes 💖
          </button>

          {!isRunaway && (
            <button
              id="btn-no"
              ref={noRef}
              className={`btn btn-no ${noDisabled ? 'disabled' : ''}`}
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              onClick={moveNoButton}
              style={{ transform: `scale(${noScale})` }}
              disabled={noDisabled}
            >
              No 😢
            </button>
          )}
        </div>
      </main>

      {/* Runaway No button — rendered at fixed position outside the card */}
      {isRunaway && (
        <button
          id="btn-no-runaway"
          ref={noRef}
          className="btn btn-no runaway"
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          onClick={moveNoButton}
          style={{ ...noStyle, transform: `scale(${noScale})` }}
        >
          No 😢
        </button>
      )}
    </>
  );
}
