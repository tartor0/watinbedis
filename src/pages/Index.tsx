import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";

const DADDY_EMOJIS = ["👨‍👦","👨‍👧","👨‍👩‍👦","👨‍👩‍👧","👨‍👦‍👦","👨‍👧‍👧","🧔‍♂️","👴","🧓","🤴","🕺","💪","👔","🎩","🧢","👨","👨‍💼","👨‍🔧","👨‍🚀","👨‍🌾","👨‍🍳","👨‍🎓","👨‍🎤","👨‍🎨","👨‍🏫","👨‍🏭","👨‍💻","👨‍🔬","👨‍🚒","👨‍✈️","👨‍🚀","👳‍♂️","👲","🧕","🤵","👰","🤰","🕴️","💂‍♂️","💂","👷‍♂️","👷","🧙‍♂️","🧙","🧚‍♂️","🧚","🧛‍♂️","🧛","🧜‍♂️","🧜","🧝‍♂️","🧝","🧞‍♂️","🧞","🧟‍♂️","🧟","💆‍♂️","💆","💇‍♂️","💇","🚶‍♂️","🚶","🏃‍♂️","🏃","💃","🕺","👯","👯‍♂️","🧖‍♂️","🧖","🧗‍♂️","🧗","🏇","🏂","🏌️‍♂️","🏌️","🏄‍♂️","🏄","🚣‍♂️","🚣","🏊‍♂️","🏊","⛹️‍♂️","⛹️","🏋️‍♂️","🏋️","🚴‍♂️","🚴","🚵‍♂️","🚵","🤸‍♂️","🤸","🤽‍♂️","🤽","🤾‍♂️","🤾","🤹‍♂️","🤹","🧘‍♂️","🧘","🛀","🛌","👨‍⚕️","👨‍⚖️","👨‍✈️","👨‍🔧","👨‍🔬","👨‍💼","👨‍💻","👨‍🎨","👨‍🏫","👨‍🏭","👨‍🚀","👨‍🚒","👨‍🦯","👨‍🦼","👨‍🦽"];
const ERROR_MESSAGES = [
  "⚠️ ERROR 666: DADDY NOT FOUND ⚠️",
  "🚨 CRITICAL ERROR: TOO MANY DADDIES 🚨",
  "💀 SYSTEM ERROR: DADDY OVERFLOW 💀",
  "🔥 ERROR: DADDY QUOTA EXCEEDED 🔥",
  "⚡ FATAL ERROR: DADDY ARRAY OUT OF BOUNDS ⚡",
  "🌀 ERROR: INFINITE DADDY LOOP DETECTED 🌀",
  "💥 ERROR: DADDY STACK OVERFLOW 💥",
  "🌪️ ERROR: DADDY MEMORY LEAK 🌪️",
  "🪳 ERROR: DADDY BUG INFESTATION 🪳",
  "🧠 ERROR: DADDY BRAIN DAMAGE 🧠",
  "👁️ ERROR: DADDY EYE BLEED 👁️",
  "🩸 ERROR: DADDY BLOOD PRESSURE TOO HIGH 🩸",
  "💉 ERROR: DADDY NEEDS MEDICAL ATTENTION 💉",
  "🔪 ERROR: DADDY STABBED IN BACK 🔪",
  "💣 ERROR: DADDY ABOUT TO EXPLODE 💣",
  "☢️ ERROR: DADDY RADIOACTIVE ☢️",
  "🧨 ERROR: DADDY COMBUSTION IMMINENT 🧨",
  "🦠 ERROR: DADDY VIRUS DETECTED 🦠",
  "👹 ERROR: DADDY DEMON POSSESSION 👹",
  "👽 ERROR: DADDY ALIEN ABDUCTION 👽"
];

const ErrorPopup = ({ message, onClose, position }: { message: string; onClose: () => void; position: { x: number; y: number } }) => (
  <div
    className="fixed z-[9999]"
    style={{ 
      left: position.x, 
      top: position.y,
      animation: 'errorPulse 0.05s infinite, errorShake 0.01s infinite',
      filter: `hue-rotate(${Math.random() * 360}deg) brightness(3) drop-shadow(0 0 20px red)`
    }}
  >
    <div className="bg-black border-8 border-red-600 p-4" style={{
      transform: `rotate(${Math.random() * 45}deg)`,
      animation: 'errorSpin 0.2s infinite linear'
    }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-red-500 font-bold text-lg animate-pulse" style={{animationDuration: '0.1s'}}>
          {message}
        </span>
        <button
          onClick={onClose}
          className="bg-red-700 text-white px-3 py-1 font-bold border-2 border-white text-xs"
          style={{
            animation: 'errorButton 0.05s infinite'
          }}
        >
          ✕ CLOSE ERROR
        </button>
      </div>
      <p className="text-white text-sm">
        ERROR CODE: {Math.floor(Math.random() * 9999)}<br/>
        DADDY COUNT: {Math.floor(Math.random() * 9999)}<br/>
        SEVERITY: CRITICAL<br/>
        SOLUTION: MORE DADDIES
      </p>
    </div>
  </div>
);

type ErrorState = { id: number; message: string; position: { x: number; y: number } };

const DaddyEmoji = ({ emoji, style }: { emoji: string; style: React.CSSProperties }) => (
  <div 
    className="fixed pointer-events-none" 
    style={{
      ...style,
      animation: 'daddyFloat 0.1s infinite linear',
      filter: `hue-rotate(${Math.random() * 360}deg) drop-shadow(0 0 30px red)`,
      textShadow: `0 0 20px hsl(${Math.random() * 360}, 100%, 50%)`
    }}
  >
    {emoji}
  </div>
);

const Index = () => {
  const navigate = useNavigate();
  const [clicks, setClicks] = useState(0);
  const [screenShake, setScreenShake] = useState(true);
  const [invertColors, setInvertColors] = useState(false);
  const [rapidFlash, setRapidFlash] = useState(false);
  const [crazyMode, setCrazyMode] = useState(true);
  const [rainbowMode, setRainbowMode] = useState(true);
  const [pixelation, setPixelation] = useState(1);
  const [imageRotation, setImageRotation] = useState(0);
  const [imageScale, setImageScale] = useState(1);
  const [imageVisible, setImageVisible] = useState(true);
  
  const [daddyEmojis] = useState(() =>
    Array.from({ length: 500 }, (_, i) => ({
      emoji: DADDY_EMOJIS[i % DADDY_EMOJIS.length],
      style: {
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 300}%`,
        animationDelay: `${Math.random() * 0.2}s`,
        animationDuration: `${0.05 + Math.random() * 0.2}s`,
        fontSize: `${30 + Math.random() * 100}px`,
        opacity: 0.7 + Math.random() * 0.3,
        filter: `hue-rotate(${Math.random() * 360}deg) brightness(${2 + Math.random() * 3})`,
        zIndex: Math.floor(Math.random() * 1000),
        transform: `rotate(${Math.random() * 360}deg)`
      },
    }))
  );
  
  const [errors, setErrors] = useState<ErrorState[]>([]);
  const errorIdRef = useRef(0);
  
  const moaningRef = useRef<HTMLAudioElement>(null);
  const bussRef = useRef<HTMLAudioElement>(null);
  const recordingRef = useRef<HTMLAudioElement>(null);

  // AUDIO FROM HELL
  useEffect(() => {
    const shouldPlay = sessionStorage.getItem('playMoaningAndBuss');
    
    if (shouldPlay === 'true') {
      if (moaningRef.current) {
        moaningRef.current.volume = 1;
        moaningRef.current.playbackRate = 2;
        moaningRef.current.play().catch(() => console.log('Moaning play failed'));
      }
      if (bussRef.current) {
        bussRef.current.volume = 1;
        bussRef.current.playbackRate = 2;
        bussRef.current.play().catch(() => console.log('Buss play failed'));
      }
      if (recordingRef.current) {
        recordingRef.current.volume = 0.8;
        recordingRef.current.play().catch(() => console.log('Recording play failed'));
      }
    }
  }, []);

  // EXTREME VISUAL EFFECTS
  useEffect(() => {
    // SCREEN SHAKE
    const shakeInterval = setInterval(() => {
      setScreenShake(prev => !prev);
    }, 50);

    // INVERT COLORS
    const invertInterval = setInterval(() => {
      setInvertColors(prev => !prev);
    }, 30);

    // RAPID FLASH
    const flashInterval = setInterval(() => {
      setRapidFlash(prev => !prev);
    }, 20);

    // CRAZY MODE
    const crazyInterval = setInterval(() => {
      setCrazyMode(prev => !prev);
    }, 40);

    // RAINBOW MODE
    const rainbowInterval = setInterval(() => {
      setRainbowMode(prev => !prev);
    }, 25);

    // PIXELATION
    const pixelInterval = setInterval(() => {
      setPixelation(prev => prev === 1 ? 5 : 1);
    }, 15);

    // IMAGE EFFECTS
    const imageInterval = setInterval(() => {
      setImageRotation(prev => (prev + 45) % 360);
      setImageScale(prev => 0.5 + Math.random() * 2);
      setImageVisible(prev => !prev);
    }, 50);

    return () => {
      clearInterval(shakeInterval);
      clearInterval(invertInterval);
      clearInterval(flashInterval);
      clearInterval(crazyInterval);
      clearInterval(rainbowInterval);
      clearInterval(pixelInterval);
      clearInterval(imageInterval);
    };
  }, []);

  const spawnError = useCallback(() => {
    const message = ERROR_MESSAGES[Math.floor(Math.random() * ERROR_MESSAGES.length)];
    const x = Math.random() * (window.innerWidth - 400);
    const y = Math.random() * (window.innerHeight - 200);
    const id = errorIdRef.current++;
    setErrors(prev => [...prev.slice(-50), { id, message, position: { x, y } }]);
  }, []);

  const closeError = useCallback((id: number) => {
    setErrors(prev => prev.filter(e => e.id !== id));
    setTimeout(() => {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => spawnError(), i * 50);
      }
    }, 100);
  }, [spawnError]);

  useEffect(() => {
    const interval = setInterval(spawnError, 500);
    const timeout = setTimeout(spawnError, 100);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [spawnError]);

  const getScreenShake = () => {
    if (!screenShake) return '';
    const intensity = 50;
    return `translateY(${Math.sin(Date.now()/10) * intensity}px)`;
  };

  return (
    <div
      className="min-h-screen overflow-hidden relative"
      style={{
        transform: getScreenShake(),
        filter: `
          ${invertColors ? 'invert(1)' : ''}
          ${crazyMode ? 'hue-rotate(180deg)' : ''}
          ${rapidFlash ? 'saturate(500%)' : ''}
          blur(${pixelation}px)
          brightness(3)
        `,
        background: rainbowMode 
          ? `linear-gradient(180deg, 
             #ff0000 0%, #ff0000 5%, 
             #ffff00 10%, #ffff00 15%, 
             #00ff00 20%, #00ff00 25%, 
             #00ffff 30%, #00ffff 35%, 
             #0000ff 40%, #0000ff 45%, 
             #ff00ff 50%, #ff00ff 55%, 
             #ff0000 60%, #ff0000 65%,
             #ffff00 70%, #ffff00 75%,
             #00ff00 80%, #00ff00 85%,
             #00ffff 90%, #00ffff 95%,
             #ff0000 100%)`
          : '#000',
        backgroundSize: '100% 400%',
        animation: 'verticalGradient 0.1s infinite linear',
        overflowY: 'auto'
      }}
    >
      {/* DADDY EMOJIS - 500 OF THEM */}
      {daddyEmojis.map((daddy, i) => (
        <DaddyEmoji key={i} {...daddy} />
      ))}

      {/* ERROR POPUPS */}
      {errors.map(error => (
        <ErrorPopup key={error.id} message={error.message} onClose={() => closeError(error.id)} position={error.position} />
      ))}

      {/* RAPID FLASH OVERLAY */}
      {rapidFlash && (
        <div 
          className="fixed inset-0 pointer-events-none z-[9000]"
          style={{
            backgroundColor: `hsl(${Math.random() * 360}, 100%, 70%)`,
            opacity: 0.6,
            animation: 'extremeFlash 0.01s infinite'
          }}
        />
      )}

      {/* MAIN CONTENT - STRAIGHT LINE VERTICAL SCROLL */}
      <div className="relative z-[8000]" style={{ minHeight: '500vh' }}>
        
        {/* SECTION 1: TITLE SCREEN */}
        <div className="h-screen flex flex-col items-center justify-center p-8" style={{
          borderBottom: '20px dashed red'
        }}>
          <h1 className="text-9xl font-bold text-center mb-12" style={{
            animation: 'titleGlitch 0.02s infinite',
            textShadow: `
              10px 10px 0 #ff0000,
              -10px -10px 0 #00ff00,
              10px -10px 0 #0000ff,
              -10px 10px 0 #ffff00,
              0 0 100px white
            `,
            filter: 'blur(1px) brightness(3)'
          }}>
            DADDY<br/>ERROR<br/>ZONE
          </h1>
          
          <div className="text-6xl text-center mb-8 animate-pulse" style={{animationDuration: '0.1s'}}>
            👨‍👦 × {Math.floor(Math.random() * 9999)} DADDIES DETECTED 👨‍👧
          </div>
          
          <button
            onClick={() => {
              for (let i = 0; i < 20; i++) spawnError();
            }}
            className="px-16 py-8 text-4xl font-bold border-8 border-white"
            style={{
              background: 'linear-gradient(180deg, #ff0000, #ffff00, #00ff00)',
              animation: 'buttonPulse 0.05s infinite',
              filter: 'brightness(3)'
            }}
          >
            🔥 GENERATE ERRORS 🔥
          </button>
        </div>

        {/* SECTION 2: KILLER IMAGE MADNESS */}
        <div className="h-screen flex flex-col items-center justify-center p-8" style={{
          borderBottom: '20px dashed blue',
          background: 'linear-gradient(180deg, #000, #ff0000, #000)'
        }}>
          <h2 className="text-7xl font-bold text-center mb-12 text-white" style={{
            animation: 'textShake 0.01s infinite',
            textShadow: '0 0 50px red'
          }}>
            KILLER.JPG - INSANE VERSION
          </h2>
          
          <div className="relative" style={{
            width: '600px',
            height: '600px',
            animation: 'containerShake 0.02s infinite'
          }}>
            {imageVisible && (
              <img 
                src="/killer.jpg" 
                alt="KILLER" 
                className="absolute inset-0 object-contain"
                style={{
                  transform: `rotate(${imageRotation}deg) scale(${imageScale})`,
                  animation: 'imageMadness 0.05s infinite',
                  filter: `
                    hue-rotate(${(Date.now()/5) % 360}deg)
                    brightness(${2 + Math.sin(Date.now()/100) * 2})
                    contrast(${2 + Math.cos(Date.now()/80) * 2})
                  `,
                  opacity: 0.8 + Math.sin(Date.now()/50) * 0.2
                }}
              />
            )}
            
            {/* OVERLAY GRID */}
            <div className="absolute inset-0 grid grid-cols-5 grid-rows-5">
              {Array.from({ length: 25 }).map((_, i) => (
                <div 
                  key={i}
                  className="border border-white opacity-20"
                  style={{
                    animation: `gridFlash ${0.1 + Math.random() * 0.2}s infinite`,
                    background: `hsl(${Math.random() * 360}, 100%, 50%)`
                  }}
                />
              ))}
            </div>
          </div>
          
          <p className="text-4xl text-center mt-12 text-white" style={{
            animation: 'blinkExtreme 0.05s infinite'
          }}>
            THIS IMAGE IS ROTATING AT {Math.floor(imageRotation)}°<br/>
            AND SCALING AT {imageScale.toFixed(2)}×
          </p>
        </div>

        {/* SECTION 3: DADDY EMOJI WALL */}
        <div className="min-h-screen p-8" style={{
          borderBottom: '20px dashed green',
          background: 'linear-gradient(180deg, #000, #0000ff, #000)'
        }}>
          <h2 className="text-7xl font-bold text-center mb-12 text-white" style={{
            animation: 'textGlitch 0.01s infinite',
            textShadow: '0 0 40px blue'
          }}>
            DADDY EMOJI WALL OF SHAME
          </h2>
          
          <div className="grid grid-cols-10 gap-4">
            {Array.from({ length: 200 }).map((_, i) => (
              <div
                key={i}
                className="text-5xl text-center p-4"
                style={{
                  animation: `emojiSpin ${0.05 + Math.random() * 0.1}s infinite linear`,
                  background: `hsl(${(i * 1.8) % 360}, 100%, 50%)`,
                  border: '4px solid white',
                  transform: `scale(${1 + Math.sin(Date.now()/100 + i) * 0.5})`,
                  filter: 'brightness(2)'
                }}
              >
                {DADDY_EMOJIS[i % DADDY_EMOJIS.length]}
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 4: ERROR MESSAGE SCROLL */}
        <div className="min-h-screen p-8" style={{
          borderBottom: '20px dashed yellow',
          background: 'linear-gradient(180deg, #000, #ff00ff, #000)'
        }}>
          <h2 className="text-7xl font-bold text-center mb-12 text-white" style={{
            animation: 'textShake 0.005s infinite',
            textShadow: '0 0 40px magenta'
          }}>
            SCROLLING ERROR MESSAGES
          </h2>
          
          <div className="space-y-4">
            {Array.from({ length: 100 }).map((_, i) => (
              <div
                key={i}
                className="p-6 text-3xl font-bold text-center"
                style={{
                  animation: `errorScroll ${0.5 + Math.random() * 1}s infinite linear`,
                  background: `hsl(${Math.random() * 360}, 100%, 20%)`,
                  border: '6px double red',
                  textShadow: '0 0 20px white',
                  transform: `translateX(${Math.sin(Date.now()/50 + i) * 100}px)`,
                  filter: 'brightness(2)'
                }}
              >
                {ERROR_MESSAGES[i % ERROR_MESSAGES.length]} - ERROR #{Math.floor(Math.random() * 10000)}
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5: CLICK COUNTER FROM HELL */}
        <div className="min-h-screen flex flex-col items-center justify-center p-8" style={{
          borderBottom: '20px dashed cyan',
          background: 'linear-gradient(180deg, #000, #00ffff, #000)'
        }}>
          <h2 className="text-7xl font-bold text-center mb-12 text-white" style={{
            animation: 'textGlitch 0.01s infinite',
            textShadow: '0 0 40px cyan'
          }}>
            CLICK TO GENERATE MORE DADDY ERRORS
          </h2>
          
          <div className="text-9xl font-bold mb-12" style={{
            animation: 'counterPulse 0.05s infinite',
            textShadow: '0 0 100px white',
            filter: 'brightness(3)'
          }}>
            {clicks}
          </div>
          
          <button
            onClick={() => {
              setClicks(c => c + 1);
              for (let i = 0; i < 10; i++) spawnError();
            }}
            className="px-20 py-10 text-5xl font-bold"
            style={{
              background: 'linear-gradient(180deg, #ff0000, #00ff00, #0000ff)',
              border: '12px solid white',
              animation: 'buttonMadness 0.02s infinite',
              filter: 'brightness(3) drop-shadow(0 0 40px red)'
            }}
          >
            👨‍👦 CLICK FOR DADDY ERRORS 👨‍👧
          </button>
          
          <div className="grid grid-cols-5 gap-4 mt-12">
            {Array.from({ length: 25 }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setClicks(c => c + Math.pow(10, i % 3 + 1));
                  for (let j = 0; j < 5; j++) spawnError();
                }}
                className="p-4 text-2xl font-bold"
                style={{
                  background: `hsl(${(Date.now()/10 + i * 14.4) % 360}, 100%, 50%)`,
                  animation: `buttonSpin ${0.1 + (i % 10) * 0.02}s infinite linear`,
                  border: '4px outset white',
                  filter: 'brightness(2)'
                }}
              >
                +{Math.pow(10, i % 3 + 1)} CLICKS
              </button>
            ))}
          </div>
        </div>

        {/* SECTION 6: FINAL WARNING */}
        <div className="min-h-screen flex flex-col items-center justify-center p-8" style={{
          background: 'linear-gradient(180deg, #000, #ff0000, #000)'
        }}>
          <h2 className="text-8xl font-bold text-center mb-12" style={{
            animation: 'finalWarning 0.01s infinite',
            textShadow: '0 0 100px white, 0 0 200px red',
            filter: 'brightness(3)'
          }}>
            ⚠️ WARNING: DADDY OVERLOAD ⚠️
          </h2>
          
          <p className="text-5xl text-center mb-8 text-white" style={{
            animation: 'blinkExtreme 0.03s infinite'
          }}>
            TOO MANY DADDIES DETECTED<br/>
            SYSTEM FAILURE IMMINENT<br/>
            PLEASE CLICK TO CONTINUE
          </p>
          
          <button
            onClick={() => {
              for (let i = 0; i < 50; i++) spawnError();
              alert("SYSTEM CRASHED - TOO MANY DADDY ERRORS");
            }}
            className="px-24 py-12 text-6xl font-bold"
            style={{
              background: 'linear-gradient(180deg, #ffff00, #ff0000, #000000)',
              border: '16px ridge red',
              animation: 'crashButton 0.05s infinite',
              filter: 'brightness(3) drop-shadow(0 0 60px yellow)'
            }}
          >
            💀 CRASH THE SYSTEM 💀
          </button>
          
          <div className="mt-12 text-4xl text-center text-white">
            <div className="mb-4" style={{animation: 'blinkExtreme 0.1s infinite'}}>
              DADDY COUNT: {Math.floor(Math.random() * 99999)}
            </div>
            <div className="mb-4" style={{animation: 'blinkExtreme 0.09s infinite'}}>
              ERROR COUNT: {Math.floor(Math.random() * 99999)}
            </div>
            <div style={{animation: 'blinkExtreme 0.08s infinite'}}>
              SANITY LEVEL: -{Math.floor(Math.random() * 100)}%
            </div>
          </div>
        </div>

      </div>

      {/* EXTREME CSS ANIMATIONS */}
      <style>{`
        @keyframes verticalGradient {
          0% { background-position: 0% 0%; }
          100% { background-position: 0% 100%; }
        }
        
        @keyframes titleGlitch {
          0% { transform: translate(0, 0) skew(0deg); filter: hue-rotate(0deg); }
          10% { transform: translate(-10px, 5px) skew(-10deg); filter: hue-rotate(36deg); }
          20% { transform: translate(10px, -5px) skew(10deg); filter: hue-rotate(72deg); }
          30% { transform: translate(-10px, -5px) skew(-5deg); filter: hue-rotate(108deg); }
          40% { transform: translate(10px, 5px) skew(5deg); filter: hue-rotate(144deg); }
          50% { transform: translate(-5px, 3px) skew(-3deg); filter: hue-rotate(180deg); }
          60% { transform: translate(5px, -3px) skew(3deg); filter: hue-rotate(216deg); }
          70% { transform: translate(-5px, -3px) skew(-2deg); filter: hue-rotate(252deg); }
          80% { transform: translate(5px, 3px) skew(2deg); filter: hue-rotate(288deg); }
          90% { transform: translate(-3px, 2px) skew(-1deg); filter: hue-rotate(324deg); }
          100% { transform: translate(0, 0) skew(0deg); filter: hue-rotate(360deg); }
        }
        
        @keyframes extremeFlash {
          0%, 100% { opacity: 0; }
          50% { opacity: 0.8; }
        }
        
        @keyframes daddyFloat {
          0% { transform: translateY(0) rotate(0deg) scale(1); }
          25% { transform: translateY(-20px) rotate(90deg) scale(1.5); }
          50% { transform: translateY(20px) rotate(180deg) scale(0.5); }
          75% { transform: translateY(-20px) rotate(270deg) scale(1.2); }
          100% { transform: translateY(0) rotate(360deg) scale(1); }
        }
        
        @keyframes errorPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        
        @keyframes errorShake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes errorSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes errorButton {
          0%, 100% { background-color: #ff0000; color: white; }
          50% { background-color: white; color: #ff0000; }
        }
        
        @keyframes buttonPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
        }
        
        @keyframes textShake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
          20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
        
        @keyframes containerShake {
          0%, 100% { transform: translateY(0); }
          25% { transform: translateY(-20px); }
          75% { transform: translateY(20px); }
        }
        
        @keyframes imageMadness {
          0% { filter: hue-rotate(0deg) brightness(1) contrast(1); }
          25% { filter: hue-rotate(90deg) brightness(3) contrast(2); }
          50% { filter: hue-rotate(180deg) brightness(1) contrast(3); }
          75% { filter: hue-rotate(270deg) brightness(2) contrast(1); }
          100% { filter: hue-rotate(360deg) brightness(1) contrast(1); }
        }
        
        @keyframes gridFlash {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.8; }
        }
        
        @keyframes blinkExtreme {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        
        @keyframes textGlitch {
          0% { text-shadow: 0 0 10px #ff0000; }
          25% { text-shadow: 0 0 20px #00ff00; }
          50% { text-shadow: 0 0 30px #0000ff; }
          75% { text-shadow: 0 0 40px #ffff00; }
          100% { text-shadow: 0 0 10px #ff0000; }
        }
        
        @keyframes emojiSpin {
          from { transform: rotate(0deg) scale(1); }
          to { transform: rotate(360deg) scale(var(--scale, 1)); }
        }
        
        @keyframes errorScroll {
          0% { transform: translateX(-100%) translateY(0); }
          100% { transform: translateX(100%) translateY(0); }
        }
        
        @keyframes counterPulse {
          0%, 100% { transform: scale(1); text-shadow: 0 0 50px white; }
          50% { transform: scale(1.3); text-shadow: 0 0 100px red; }
        }
        
        @keyframes buttonMadness {
          0% { transform: scale(1) rotate(0deg); background: linear-gradient(180deg, #ff0000, #00ff00, #0000ff); }
          25% { transform: scale(1.1) rotate(5deg); background: linear-gradient(180deg, #ffff00, #ff00ff, #00ffff); }
          50% { transform: scale(1.2) rotate(0deg); background: linear-gradient(180deg, #00ff00, #0000ff, #ff0000); }
          75% { transform: scale(1.1) rotate(-5deg); background: linear-gradient(180deg, #ff00ff, #ffff00, #00ff00); }
          100% { transform: scale(1) rotate(0deg); background: linear-gradient(180deg, #ff0000, #00ff00, #0000ff); }
        }
        
        @keyframes buttonSpin {
          from { transform: rotate(0deg) scale(1); }
          to { transform: rotate(360deg) scale(1.2); }
        }
        
        @keyframes finalWarning {
          0% { color: #ff0000; transform: scale(1); }
          25% { color: #ffff00; transform: scale(1.1); }
          50% { color: #00ff00; transform: scale(1.2); }
          75% { color: #00ffff; transform: scale(1.1); }
          100% { color: #ff0000; transform: scale(1); }
        }
        
        @keyframes crashButton {
          0% { background: linear-gradient(180deg, #ffff00, #ff0000, #000000); border-color: red; }
          25% { background: linear-gradient(180deg, #ff0000, #000000, #ffff00); border-color: yellow; }
          50% { background: linear-gradient(180deg, #000000, #ffff00, #ff0000); border-color: black; }
          75% { background: linear-gradient(180deg, #ffff00, #000000, #ff0000); border-color: white; }
          100% { background: linear-gradient(180deg, #ffff00, #ff0000, #000000); border-color: red; }
        }
        
        body {
          overflow-x: hidden;
          margin: 0;
          padding: 0;
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='15' fill='%23ff0000'/%3E%3C/svg%3E") 16 16, auto;
        }
        
        * {
          user-select: none;
          -webkit-user-select: none;
        }
        
        ::-webkit-scrollbar {
          width: 30px;
          background: linear-gradient(180deg, #ff0000, #00ff00, #0000ff);
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ffff00, #ff00ff, #00ffff);
          animation: rainbowExtreme 0.1s infinite linear;
        }
      `}</style>

      {/* AUDIO ELEMENTS */}
      <audio ref={moaningRef} loop preload="auto" style={{ display: 'none' }}>
        <source src="/Voicy_Loud Moaning.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={bussRef} loop preload="auto" style={{ display: 'none' }}>
        <source src="/Voicy_I'm about to bus.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={recordingRef} loop preload="auto" style={{ display: 'none' }}>
        <source src="/Recording (2).mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default Index;