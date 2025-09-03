
import React, { useState, useEffect, useRef } from 'react';
import AuroraBackground from './components/AuroraBackground';
import ThreeCanvas from './components/ThreeCanvas';
import Polaroid from './components/Polaroid';

// Declare globals from CDN
declare const confetti: any;
declare const gsap: any;

// Helper Component: CardContainer
// Defined outside App to prevent re-declaration on each render
const CardContainer = React.forwardRef<HTMLDivElement, { children: React.ReactNode; className?: string }>(({ children, className }, ref) => (
  <div
    ref={ref}
    style={{ display: 'none', opacity: 0, transform: 'translateY(20px)' }} // Initial state for GSAP
    className={`absolute flex flex-col justify-center items-center w-[90%] max-w-[700px] min-h-[400px] bg-[var(--card-bg)] rounded-[20px] backdrop-blur-[25px] border border-solid border-[var(--card-border)] shadow-[0_15px_30px_rgba(0,0,0,0.4)] p-6 md:p-10 text-center ${className}`}
  >
    {children}
  </div>
));

// Helper Component: MainButton
const MainButton: React.FC<{ onClick: () => void; children: React.ReactNode; id?: string }> = ({ onClick, children, id }) => (
  <button
    id={id}
    onClick={onClick}
    className="main-button mt-8 py-3 px-10 rounded-full text-white font-bold text-lg cursor-pointer border-none outline-none shadow-[0_0_15px_rgba(255,106,136,0.6)] transition-all duration-300 ease-in-out relative overflow-hidden hover:-translate-y-1 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,106,136,0.8)] active:translate-y-px active:scale-95 active:shadow-[0_0_10px_rgba(255,106,136,0.4)]"
  >
    {children}
  </button>
);


const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const totalSteps = 5;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  useEffect(() => {
    const el = stepRefs.current[0];
    if (el) {
      el.style.display = 'flex';
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.inOut'
      });
    }
  }, []);

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      const next = currentStep + 1;
      const outEl = stepRefs.current[currentStep];
      const inEl = stepRefs.current[next];

      if (outEl) {
        gsap.to(outEl, {
          opacity: 0,
          y: -20,
          scale: 0.95,
          duration: 0.6,
          ease: 'power3.inOut',
          onComplete: () => {
            outEl.style.display = 'none';
            if (inEl) {
              inEl.style.display = 'flex';
              gsap.fromTo(inEl, { opacity: 0, y: 20, scale: 1 }, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: 'power3.inOut'
              });
            }
          }
        });
      }
      setCurrentStep(next);
    }
  };

  const celebrate = () => {
      setIsCelebrating(true);
      const celebrateButton = document.getElementById('celebrate-button');
      const finalMessage = document.getElementById('final-message');

      if (celebrateButton) {
        gsap.to(celebrateButton, { opacity: 0, duration: 0.5, onComplete: () => {
            celebrateButton.style.display = 'none';
        }});
      }
      if (finalMessage) {
        gsap.fromTo(finalMessage, { opacity: 0, y: 20}, { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
      }

      const duration = 5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      function randomInRange(min: number, max: number) {
          return Math.random() * (max - min) + min;
      }

      const interval = setInterval(() => {
          const timeLeft = animationEnd - Date.now();
          if (timeLeft <= 0) return clearInterval(interval);
          confetti({ ...defaults, particleCount: 2, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, angle: randomInRange(55, 125), scalar: randomInRange(0.8, 1.2) });
          confetti({ ...defaults, particleCount: 2, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, angle: randomInRange(55, 125), scalar: randomInRange(0.8, 1.2) });
      }, 250);
  };
  
  return (
    <main className="w-screen h-screen flex items-center justify-center">
      <AuroraBackground />
      <ThreeCanvas isCelebrating={isCelebrating} />
      
      <div className="fixed top-5 left-1/2 -translate-x-1/2 w-[80%] max-w-[600px] h-2 bg-white/10 backdrop-blur-md rounded-md overflow-hidden z-50">
          <div className="progress-bar h-full rounded-md transition-all duration-700 ease-out" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="relative w-full h-full flex items-center justify-center">
        <CardContainer ref={el => { stepRefs.current[0] = el; }}>
            <span className="icon-large mb-6 text-6xl drop-shadow-[0_0_15px_rgba(255,106,136,0.7)]">❤️</span>
            <h1 className="text-3xl lg:text-4xl mb-4">Hey Beautiful,</h1>
            <p className="text-lg mb-8 max-w-md text-gray-300">I built a little world for you, just to bring a smile to your face on your special day.</p>
            <MainButton onClick={nextStep}>Let's Begin</MainButton>
        </CardContainer>

        <CardContainer ref={el => { stepRefs.current[1] = el; }}>
            <span className="icon-large mb-6 text-6xl drop-shadow-[0_0_15px_rgba(255,106,136,0.7)]">🎉</span>
            <h1 className="text-3xl lg:text-4xl mb-4">Happy Birthday!</h1>
            <p className="text-lg mb-8 max-w-md text-gray-300">Another year of you making the world brighter. Your existence is a gift, and I'm so lucky to witness it.</p>
            <MainButton onClick={nextStep}>There's more...</MainButton>
        </CardContainer>
        
        <CardContainer ref={el => { stepRefs.current[2] = el; }}>
            <h1 className="text-3xl lg:text-4xl mb-6">A Few Things I Adore About You</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-8">
                <div className="bento-card col-span-1 md:col-span-2 bg-stone-900/80 rounded-2xl p-6 text-left border border-white/10 shadow-lg hover:-translate-y-1 transition-transform duration-200">
                    <h3 className="text-2xl mb-2">✨ Your Unmatched Kindness</h3>
                    <p className="text-base leading-relaxed text-gray-400">The genuine warmth you show to everyone is something truly rare and beautiful.</p>
                </div>
                <div className="bento-card col-span-1 bg-stone-900/80 rounded-2xl p-6 text-left border border-white/10 shadow-lg hover:-translate-y-1 transition-transform duration-200">
                    <h3 className="text-2xl mb-2">😊 That Smile</h3>
                    <p className="text-base leading-relaxed text-gray-400">It's a work of art.</p>
                </div>
                <div className="bento-card col-span-1 md:col-span-2 bg-stone-900/80 rounded-2xl p-6 text-left border border-white/10 shadow-lg hover:-translate-y-1 transition-transform duration-200">
                    <h3 className="text-2xl mb-2">🌟 Your Radiant Spirit</h3>
                    <p className="text-base leading-relaxed text-gray-400">Your passion for life is infectious. Being around you makes everything feel more exciting and possible.</p>
                </div>
            </div>
            <MainButton onClick={nextStep}>Remember this?</MainButton>
        </CardContainer>

        <CardContainer ref={el => { stepRefs.current[3] = el; }}>
            <h1 className="text-3xl lg:text-4xl mb-4">That One Time...</h1>
            <Polaroid />
            <p className="text-lg mb-8 max-w-md text-gray-300">Every moment with you feels like a scene from a movie I'd watch on repeat.</p>
            <MainButton onClick={nextStep}>One last thing...</MainButton>
        </CardContainer>

        <CardContainer ref={el => { stepRefs.current[4] = el; }}>
            <span className="icon-large mb-6 text-6xl drop-shadow-[0_0_15px_rgba(255,106,136,0.7)]">🎂</span>
            <h1 className="text-3xl lg:text-4xl mb-4">My Wish For You</h1>
            <p className="text-lg mb-8 max-w-md text-gray-300">May the next year bring you all the love, success, and pure happiness you so rightfully deserve. May your dreams soar higher than ever.</p>
            <h2 id="final-message" style={{opacity: 0, transform: 'translateY(20px)'}} className="text-3xl lg:text-4xl mt-10">Happy Birthday, my Vanshikaaa! ❤️</h2>
            <MainButton id="celebrate-button" onClick={celebrate}>Celebrate!</MainButton>
        </CardContainer>
      </div>
    </main>
  );
}

export default App;
