import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const TartorGateway = () => {
  const navigate = useNavigate();
  const [clicks, setClicks] = useState(0);
  const [bloodDrips, setBloodDrips] = useState<Array<{id: number, x: number, y: number, speed: number}>>([]);
  const [showSecret, setShowSecret] = useState(false);
  const [screenGlitch, setScreenGlitch] = useState(true);
  const [buttonRotations] = useState({hellYes: 0, yesScared: 0});
  const [crazyMode, setCrazyMode] = useState(true);
  const [rainbowMode, setRainbowMode] = useState(true);
  const [spinningEmojis, setSpinningEmojis] = useState<Array<{id: number, x: number, y: number, emoji: string, rotation: number, size: number}>>([]);
  const [daddyEmojis, setDaddyEmojis] = useState<Array<{id: number, x: number, y: number, size: number, visible: boolean, type: string}>>([]);
  const [flashLights, setFlashLights] = useState<Array<{id: number, x: number, y: number, color: string, size: number}>>([]);
  const [screamQueue, setScreamQueue] = useState<number[]>([]);
  const [textVisible, setTextVisible] = useState(true);
  const [invertColors, setInvertColors] = useState(false);
  const [screenShake, setScreenShake] = useState(true);
  const [rapidFlash, setRapidFlash] = useState(false);
  const textRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef1 = useRef<HTMLAudioElement>(null);
  const audioRef2 = useRef<HTMLAudioElement>(null);
  const moaningRef = useRef<HTMLAudioElement>(null);
  const bussRef = useRef<HTMLAudioElement>(null);
  const audioStartedRef = useRef(false);

  // DADDY EMOJIS - APPEAR WITH SCREECHING SOUND
  const daddyEmojiTypes = ["👨‍👦", "👨‍👧", "👨‍👩‍👦", "👨‍👩‍👧", "👨‍👦‍👦", "👨‍👧‍👧", "🧔‍♂️", "👴", "🧓", "🤴", "🕺", "💪", "👔", "🎩", "🧢", "👨", "👨‍💼", "👨‍🔧", "👨‍🚀"];

  // SCREAM SOUNDS - HORROR
  const screamSounds = [
    'https://assets.mixkit.co/sfx/preview/mixkit-horror-scream-2836.mp3',
    'https://assets.mixkit.co/sfx/preview/mixkit-creature-scream-2207.mp3',
    'https://assets.mixkit.co/sfx/preview/mixkit-demonic-scream-483.mp3',
    'https://assets.mixkit.co/sfx/preview/mixkit-sci-fi-horror-scream-361.mp3',
    'https://assets.mixkit.co/sfx/preview/mixkit-werewolf-howling-391.mp3'
  ];

  // FORCE AUDIO TO PLAY - TRIGGERED BY ANY USER INTERACTION
  const forceAudioPlay = () => {
    if (audioStartedRef.current) return;
    
    audioStartedRef.current = true;
    
    if (audioRef1.current) {
      audioRef1.current.volume = 0.5;
      audioRef1.current.play().catch(() => console.log('Audio 1 blocked'));
    }
    if (audioRef2.current) {
      audioRef2.current.volume = 0.5;
      audioRef2.current.play().catch(() => console.log('Audio 2 blocked'));
    }
  };

  // TRY AUTOPLAY ON LOAD + SETUP GLOBAL CLICK LISTENER
  useEffect(() => {
    // Try immediate autoplay
    const tryAutoplay = async () => {
      try {
        if (audioRef1.current) {
          audioRef1.current.volume = 0.5;
          await audioRef1.current.play();
          audioStartedRef.current = true;
        }
        if (audioRef2.current) {
          audioRef2.current.volume = 0.5;
          await audioRef2.current.play();
        }
      } catch (err) {
        // If autoplay blocked, set up click listener
        console.log('Autoplay blocked, waiting for user interaction');
      }
    };

    setTimeout(tryAutoplay, 100);

    // Global click/touch listener to force play audio on ANY interaction
    const handleFirstInteraction = () => {
      forceAudioPlay();
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('touchstart', handleFirstInteraction);
    document.addEventListener('keydown', handleFirstInteraction);

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  // Start ALL INSANE EFFECTS
  useEffect(() => {
    // RAPID SCREEN GLITCHES (EPILEPSY WARNING)
    const glitchInterval = setInterval(() => {
      setScreenGlitch(prev => !prev);
      setTextVisible(prev => !prev);
      setInvertColors(prev => !prev);
      setRapidFlash(prev => !prev);
    }, 50); // EXTREME SPEED

    // CRAZY MODE TOGGLE
    const crazyInterval = setInterval(() => {
      setCrazyMode(prev => !prev);
    }, 100);

    // RAINBOW MODE TOGGLE
    const rainbowInterval = setInterval(() => {
      setRainbowMode(prev => !prev);
    }, 80);

    // BLOOD DRIPS EVERYWHERE
    const dripInterval = setInterval(() => {
      setBloodDrips(prev => {
        const newDrip = {
          id: Date.now(),
          x: Math.random() * 100,
          y: -10,
          speed: 2 + Math.random() * 8
        };
        return [...prev.slice(-200), newDrip];
      });
    }, 20); // EXTREMELY FAST

    // SPINNING EMOJIS EVERYWHERE
    const emojiInterval = setInterval(() => {
      if (spinningEmojis.length < 100) {
        setSpinningEmojis(prev => [...prev.slice(-200), {
          id: Date.now(),
          x: Math.random() * 100,
          y: Math.random() * 100,
          emoji: ["🌀","🌪️","⚡","💫","✨","🌟","☄️","🎆","🎇","🔄","🌊","🌈","🌠","💥","🔥","💢","💫","✨","🌟","⭐"][Math.floor(Math.random() * 20)],
          rotation: Math.random() * 360,
          size: 20 + Math.random() * 60
        }]);
      }
    }, 30); // EXTREMELY FAST

    // DADDY EMOJIS APPEAR WITH SCREAM - CONSTANT
    const daddyInterval = setInterval(() => {
      if (daddyEmojis.length < 50) {
        const newEmoji = {
          id: Date.now(),
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: 30 + Math.random() * 100,
          visible: true,
          type: daddyEmojiTypes[Math.floor(Math.random() * daddyEmojiTypes.length)]
        };
        setDaddyEmojis(prev => [...prev.slice(-100), newEmoji]);
        
        // PLAY SCREAM SOUND
        const screamIndex = Math.floor(Math.random() * screamSounds.length);
        setScreamQueue(prev => [...prev, screamIndex]);
        
        // Hide after random time
        setTimeout(() => {
          setDaddyEmojis(prev => prev.filter(e => e.id !== newEmoji.id));
        }, 100 + Math.random() * 400);
      }
    }, 50); // EXTREMELY FAST

    // FLASHING LIGHTS - EPILEPSY WARNING
    const flashInterval = setInterval(() => {
      if (flashLights.length < 80) {
        setFlashLights(prev => [...prev.slice(-150), {
          id: Date.now(),
          x: Math.random() * 100,
          y: Math.random() * 100,
          color: `hsl(${Math.random() * 360}, 100%, 50%)`,
          size: 50 + Math.random() * 200
        }]);
      }
    }, 40); // EXTREMELY FAST

    // SCREEN SHAKE TOGGLE
    const shakeInterval = setInterval(() => {
      setScreenShake(prev => !prev);
    }, 150);

    // Play scream sounds when added to queue
    const soundInterval = setInterval(() => {
      if (screamQueue.length > 0 && Math.random() > 0.3) {
        const playScream = async () => {
          const screamIndex = screamQueue[0];
          try {
            const audio = new Audio(screamSounds[screamIndex]);
            audio.volume = 0.2;
            await audio.play();
          } catch (err) {
            // Ignore audio errors
          }
          setScreamQueue(prev => prev.slice(1));
        };
        playScream();
      }
    }, 50);

    // Add random audio effects
    const randomAudioInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        try {
          const sounds = [
            'https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-explosion-2759.mp3',
            'https://assets.mixkit.co/sfx/preview/mixkit-retro-game-emergency-alarm-1000.mp3',
            'https://assets.mixkit.co/sfx/preview/mixkit-game-show-wrong-answer-buzzer-952.mp3'
          ];
          const audio = new Audio(sounds[Math.floor(Math.random() * sounds.length)]);
          audio.volume = 0.1;
          audio.play();
        } catch (err) {
          // Ignore
        }
      }
    }, 300);

    return () => {
      clearInterval(glitchInterval);
      clearInterval(crazyInterval);
      clearInterval(rainbowInterval);
      clearInterval(dripInterval);
      clearInterval(emojiInterval);
      clearInterval(daddyInterval);
      clearInterval(flashInterval);
      clearInterval(shakeInterval);
      clearInterval(soundInterval);
      clearInterval(randomAudioInterval);
    };
  }, [spinningEmojis.length, daddyEmojis.length, flashLights.length, screamQueue.length]);

  // Animate blood drips
  useEffect(() => {
    const interval = setInterval(() => {
      setBloodDrips(prev => 
        prev.map(drip => ({
          ...drip,
          y: drip.y + drip.speed,
          x: drip.x + Math.sin(Date.now() / 100 + drip.id) * 2
        })).filter(drip => drip.y < 120)
      );
    }, 16); // 60 FPS
    return () => clearInterval(interval);
  }, []);

  // Animate spinning emojis
  useEffect(() => {
    const interval = setInterval(() => {
      setSpinningEmojis(prev =>
        prev.map(emoji => ({
          ...emoji,
          rotation: (emoji.rotation + 10) % 360,
          x: (emoji.x + 0.5) % 100,
          y: (emoji.y + 0.3) % 100
        }))
      );
    }, 16); // 60 FPS
    return () => clearInterval(interval);
  }, []);

  // Animate flashing lights
  useEffect(() => {
    const interval = setInterval(() => {
      setFlashLights(prev => prev.filter(light => Date.now() - light.id < 200));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const playInsaneSound = () => {
    try {
      const sounds = [
        'https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-explosion-2759.mp3',
        'https://assets.mixkit.co/sfx/preview/mixkit-game-show-wrong-answer-buzzer-952.mp3',
        'https://assets.mixkit.co/sfx/preview/mixkit-retro-game-emergency-alarm-1000.mp3'
      ];
      const audio = new Audio(sounds[Math.floor(Math.random() * sounds.length)]);
      audio.volume = 0.3;
      audio.play();
      
      // Play multiple sounds
      setTimeout(() => {
        const audio2 = new Audio(sounds[Math.floor(Math.random() * sounds.length)]);
        audio2.volume = 0.2;
        audio2.play();
      }, 100);
    } catch (err) {
      // Ignore
    }
  };

  // RANDOM SPEED CHANGES FOR MOANING AND BUSS SOUNDS
  const startRandomSpeedChanges = () => {
    const changeSpeed = () => {
      // Random speed between 0.5x (slow) and 2x (fast)
      const randomSpeed = 0.5 + Math.random() * 1.5;
      
      if (moaningRef.current) {
        moaningRef.current.playbackRate = randomSpeed;
      }
      if (bussRef.current) {
        bussRef.current.playbackRate = randomSpeed;
      }
      
      // Change speed every 1-3 seconds randomly
      const nextChange = 1000 + Math.random() * 2000;
      setTimeout(changeSpeed, nextChange);
    };
    
    // Start the speed changes after a short delay
    setTimeout(changeSpeed, 500);
  };

  const handleYesClick = (type: 'hell' | 'yes') => {
    setClicks(prev => prev + 1);
    
    // STOP BACKGROUND AUDIO
    if (audioRef1.current) {
      audioRef1.current.pause();
      audioRef1.current.currentTime = 0;
    }
    if (audioRef2.current) {
      audioRef2.current.pause();
      audioRef2.current.currentTime = 0;
    }
    
    // PLAY MOANING SOUND
    if (moaningRef.current) {
      moaningRef.current.volume = 0.7;
      moaningRef.current.play().catch(err => console.log('Moaning play failed:', err));
    }
    
    // PLAY BUSS SOUND
    if (bussRef.current) {
      bussRef.current.volume = 0.7;
      bussRef.current.play().catch(err => console.log('Buss play failed:', err));
    }
    
    // Save to sessionStorage so sounds continue on next page
    sessionStorage.setItem('playMoaningAndBuss', 'true');
    
    // Start random speed changes
    startRandomSpeedChanges();
    
    // Force audio to play if it hasn't started
    forceAudioPlay();
    
    // Play insane sound
    playInsaneSound();
    
    // Create MASSIVE explosion effect
    for (let i = 0; i < 200; i++) {
      setTimeout(() => {
        setBloodDrips(prev => {
          const newDrip = {
            id: Date.now() + i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            speed: 3 + Math.random() * 10
          };
          return [...prev, newDrip];
        });
      }, i * 2);
    }

    // Add spinning emojis
    for (let i = 0; i < 50; i++) {
      setSpinningEmojis(prev => [...prev, {
        id: Date.now() + i * 10,
        x: Math.random() * 100,
        y: Math.random() * 100,
        emoji: ["💥","🔥","🌟","⚡","💫","🎆","🎇","✨","☄️","💢","💣","🧨"][Math.floor(Math.random() * 12)],
        rotation: Math.random() * 360,
        size: 30 + Math.random() * 70
      }]);
    }

    // Add daddy emojis with screams
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const newEmoji = {
          id: Date.now() + i * 20,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: 50 + Math.random() * 100,
          visible: true,
          type: daddyEmojiTypes[Math.floor(Math.random() * daddyEmojiTypes.length)]
        };
        setDaddyEmojis(prev => [...prev, newEmoji]);
        
        // Play scream sound
        const screamIndex = Math.floor(Math.random() * screamSounds.length);
        setScreamQueue(prev => [...prev, screamIndex]);
        
        setTimeout(() => {
          setDaddyEmojis(prev => prev.filter(e => e.id !== newEmoji.id));
        }, 300);
      }, i * 30);
    }

    // Add flashing lights
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        setFlashLights(prev => [...prev, {
          id: Date.now() + i * 15,
          x: Math.random() * 100,
          y: Math.random() * 100,
          color: `hsl(${Math.random() * 360}, 100%, 50%)`,
          size: 100 + Math.random() * 300
        }]);
      }, i * 10);
    }

    // EXTREME VISUAL EFFECTS
    setCrazyMode(true);
    setRainbowMode(true);
    setRapidFlash(true);
    
    setTimeout(() => {
      navigate('/home');
    }, 1500);
  };

  const handleSecretCode = () => {
    setShowSecret(true);
    setCrazyMode(true);
    
    // Play creepy sound
    try {
      const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-creepy-laugh-2200.mp3');
      audio.volume = 0.4;
      audio.play();
    } catch (err) {
      // Ignore
    }
    
    setTimeout(() => {
      setShowSecret(false);
      setCrazyMode(false);
    }, 2000);
  };

  const handleTextClick = () => {
    // Force audio to play
    forceAudioPlay();
    
    if (textRef.current) {
      // Play spin sound
      try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-spinning-coin-1993.mp3');
        audio.volume = 0.3;
        audio.play();
      } catch (err) {
        // Ignore
      }
    }
  };

  // Calculate screen shake
  const getScreenShake = () => {
    if (!screenShake) return 'none';
    const intensity = 20;
    return `translate(${Math.sin(Date.now()/30) * intensity}px, ${Math.cos(Date.now()/40) * intensity}px) rotate(${Math.sin(Date.now()/50) * 5}deg)`;
  };

  return (
    <div 
      ref={containerRef}
      className="relative min-h-screen overflow-hidden"
      onClick={forceAudioPlay}
      style={{
        transform: getScreenShake(),
        transition: 'transform 0.01s linear',
        filter: `
          ${invertColors ? 'invert(1)' : ''}
          ${crazyMode ? 'hue-rotate(180deg)' : ''}
          ${screenGlitch ? 'contrast(200%) brightness(2)' : ''}
          ${rapidFlash ? 'saturate(300%)' : ''}
        `,
        background: rainbowMode 
          ? `linear-gradient(45deg, 
             #ff0000 0%, #ff0000 10%, 
             #00ff00 20%, #00ff00 30%, 
             #0000ff 40%, #0000ff 50%, 
             #ffff00 60%, #ffff00 70%, 
             #ff00ff 80%, #ff00ff 90%, 
             #ff0000 100%)`
          : '#000',
        backgroundSize: '400% 400%',
        animation: 'gradientMove 0.5s infinite linear'
      }}
    >
      {/* FLASHING LIGHTS - EPILEPSY WARNING */}
      {flashLights.map(light => (
        <div
          key={light.id}
          className="absolute rounded-full pointer-events-none animate-ping"
          style={{
            left: `${light.x}%`,
            top: `${light.y}%`,
            width: `${light.size}px`,
            height: `${light.size}px`,
            backgroundColor: light.color,
            opacity: 0.7,
            zIndex: 1,
            animationDuration: '0.1s',
            filter: 'blur(20px)',
            transform: `translate(-50%, -50%)`
          }}
        />
      ))}

      {/* SPINNING EMOJIS - EXTREME AMOUNT */}
      {spinningEmojis.map(emoji => (
        <div
          key={emoji.id}
          className="absolute pointer-events-none"
          style={{
            left: `${emoji.x}%`,
            top: `${emoji.y}%`,
            transform: `translate(-50%, -50%) rotate(${emoji.rotation}deg)`,
            fontSize: `${emoji.size}px`,
            zIndex: 2,
            filter: 'drop-shadow(0 0 10px white)',
            opacity: 0.9
          }}
        >
          {emoji.emoji}
        </div>
      ))}

      {/* DADDY EMOJIS - CONSTANT BLINKING WITH SCREAMS */}
      {daddyEmojis.map(emoji => (
        <div
          key={emoji.id}
          className="absolute pointer-events-none animate-ping"
          style={{
            left: `${emoji.x}%`,
            top: `${emoji.y}%`,
            fontSize: `${emoji.size}px`,
            zIndex: 3,
            animationDuration: '0.05s',
            textShadow: '0 0 30px #ff0000, 0 0 60px #ff0000',
            opacity: emoji.visible ? 1 : 0,
            transform: `translate(-50%, -50%)`,
            filter: 'blur(1px)'
          }}
        >
          {emoji.type}
        </div>
      ))}

      {/* BLOOD DRIPS - EVERYWHERE */}
      {bloodDrips.map(drip => (
        <div
          key={drip.id}
          className="absolute text-4xl pointer-events-none"
          style={{
            left: `${drip.x}%`,
            top: `${drip.y}%`,
            color: '#ff0000',
            textShadow: '0 0 20px #ff0000',
            opacity: 0.8,
            zIndex: 1,
            filter: 'blur(1px)',
            transform: `translate(-50%, -50%)`
          }}
        >
          {["💉","🩸","🔪","⚰️","☠️","💀","🩸","💉"][Math.floor(Math.random() * 8)]}
        </div>
      ))}

      {/* RAPID FLASH OVERLAY */}
      {rapidFlash && (
        <div 
          className="fixed inset-0 pointer-events-none z-10"
          style={{
            backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
            opacity: 0.3,
            animation: 'flash 0.05s infinite'
          }}
        />
      )}

      {/* GLITCH OVERLAY */}
      {screenGlitch && (
        <div className="fixed inset-0 pointer-events-none z-5" style={{
          background: `linear-gradient(0deg, 
            transparent 50%, 
            rgba(255,0,0,0.3) 50%
          )`,
          backgroundSize: '100% 4px',
          opacity: 0.5
        }} />
      )}

      {/* MAIN CONTENT - BARELY VISIBLE THROUGH THE MADNESS */}
      <div 
        className="relative z-20 flex flex-col items-center justify-start min-h-screen p-4 pt-8"
        style={{
          mixBlendMode: 'difference',
          opacity: textVisible ? 1 : 0,
          transition: 'opacity 0.01s linear'
        }}
      >
        {/* WARNING BANNER - SPINNING EXTREMELY FAST */}
        <div 
          className="w-full max-w-6xl mb-2 p-3"
          style={{
            background: 'linear-gradient(90deg, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)',
            border: '6px solid white',
            animation: 'spin 0.3s linear infinite',
            transform: `rotate(${Math.sin(Date.now()/20) * 45}deg)`,
            boxShadow: '0 0 50px white, inset 0 0 30px black'
          }}
        >
          <p className="text-xl md:text-2xl font-bold text-center text-black font-mono animate-pulse" style={{animationDuration: '0.1s'}}>
            ⚠️ EPILEPSY WARNING: EXTREME FLASHING LIGHTS ⚠️
          </p>
        </div>

        {/* MAIN CONTAINER - ABSOLUTE VISUAL HELL */}
        <div 
          className="w-full max-w-6xl mb-3 p-4 relative overflow-hidden"
          style={{
            background: crazyMode 
              ? `linear-gradient(45deg, 
                 #ff0000 0%, #00ff00 25%, 
                 #0000ff 50%, #ffff00 75%, 
                 #ff0000 100%)`
              : 'rgba(0,0,0,0.7)',
            border: '8px dashed white',
            animation: 'shake 0.02s infinite, borderFlash 0.1s infinite',
            boxShadow: '0 0 100px white, inset 0 0 50px black',
            transform: `skew(${Math.sin(Date.now()/30) * 10}deg, ${Math.cos(Date.now()/40) * 10}deg) scale(${1 + Math.sin(Date.now()/50) * 0.2})`
          }}
        >
          {/* MAIN TITLE - BARELY READABLE */}
          <h1 
            ref={textRef}
            className="text-3xl md:text-6xl font-black text-center mb-1 leading-tight cursor-pointer"
            onClick={handleTextClick}
            style={{
              textShadow: `
                5px 5px 0 #ff0000,
                -5px -5px 0 #00ff00,
                5px -5px 0 #0000ff,
                -5px 5px 0 #ffff00,
                0 0 30px white
              `,
              animation: 'textGlitch 0.05s infinite',
              color: rainbowMode ? `hsl(${(Date.now()/10) % 360}, 100%, 50%)` : 'white',
              transform: `scale(${1 + Math.sin(Date.now()/30) * 0.3})`
            }}
          >
            <span className="block">ARE</span>
            <span className="block">YOU</span>
            <span className="block">TARTOR'S</span>
            <span className="block">FUCKING</span>
            <span className="block">DADDY?</span>
          </h1>
          
          {/* CLICK COUNTER - SPINNING FASTER */}
          <div className="text-center mb-2">
            <div 
              className="inline-block p-2 rounded-full"
              style={{
                background: 'black',
                border: '4px solid lime',
                animation: 'spin 0.5s linear infinite',
                boxShadow: '0 0 20px lime'
              }}
            >
              <p className="text-lime-400 font-black text-lg">
                CLICKS: <span className="text-red-500 text-2xl">{clicks}</span>
              </p>
            </div>
          </div>

          {/* BUTTONS - RAISED AND MORE VISIBLE */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-2">
            {/* HELL YES BUTTON */}
            <button
              onClick={() => handleYesClick('hell')}
              className="relative px-8 py-6 text-2xl md:text-4xl font-black"
              style={{
                background: `linear-gradient(45deg, 
                  #ff0000, #ff8800, #ffff00, 
                  #00ff00, #0088ff, #8800ff, 
                  #ff0088, #ff0000)`,
                border: '6px solid black',
                borderRadius: '50px',
                animation: 'pulse 0.1s infinite, gradientMove 0.3s infinite linear',
                boxShadow: '0 0 30px white, inset 0 0 15px black',
                transform: `rotate(${(Date.now()/20) % 360}deg) scale(${1 + Math.sin(Date.now()/40) * 0.3})`,
                backgroundSize: '400% 400%',
                zIndex: 50
              }}
            >
              <span className="text-white mix-blend-difference">HELL YES</span>
            </button>

            {/* YES BUTTON */}
            <button
              onClick={() => handleYesClick('yes')}
              className="relative px-8 py-6 text-2xl md:text-4xl font-black"
              style={{
                background: `linear-gradient(45deg, 
                  #00ff00, #00ffff, #0088ff, 
                  #8800ff, #ff00ff, #ff0088, 
                  #ff8800, #00ff00)`,
                border: '6px dashed black',
                borderRadius: '0 50px 0 50px',
                animation: 'pulse 0.08s infinite, gradientMove 0.2s infinite linear',
                boxShadow: '0 0 30px cyan, inset 0 0 15px black',
                transform: `rotate(${(Date.now()/15) % 360}deg) scale(${1 + Math.cos(Date.now()/40) * 0.3})`,
                backgroundSize: '400% 400%',
                zIndex: 50
              }}
            >
              <span className="text-black">YES (but scared)</span>
            </button>
          </div>

          {/* NO ESCAPE - BLINKING WARNING */}
          <div className="text-center">
            <div 
              className="inline-block p-2 border-4 border-dotted border-red-500"
              style={{
                animation: 'blink 0.05s infinite'
              }}
            >
              <p className="text-white text-base md:text-lg font-black">
                ⚠️ NO ESCAPE - ONLY DIGITAL HELL AWAITS ⚠️
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM WARNINGS - SPINNING */}
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { text: '⚠️ PERMANENT EYE DAMAGE', color: '#ff0000' },
            { text: '⚠️ EXTREME FLASHING LIGHTS', color: '#ffff00' },
            { text: '⚠️ SEIZURE WARNING', color: '#00ff00' }
          ].map((warning, i) => (
            <div
              key={i}
              className="p-2 text-center"
              style={{
                background: warning.color,
                animation: `spin ${0.3 + i * 0.1}s linear infinite`,
                transform: `rotate(${Math.sin(Date.now()/50 + i) * 30}deg)`
              }}
            >
              <p className="text-black font-black text-sm">
                {warning.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CSS FOR ABSOLUTE VISUAL HELL */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
          20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        
        @keyframes flash {
          0%, 100% { opacity: 0; }
          50% { opacity: 0.5; }
        }
        
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes borderFlash {
          0% { border-color: #ff0000; }
          25% { border-color: #00ff00; }
          50% { border-color: #0000ff; }
          75% { border-color: #ffff00; }
          100% { border-color: #ff0000; }
        }
        
        @keyframes textGlitch {
          0% { transform: translate(0) skew(0deg); }
          20% { transform: translate(-2px, 2px) skew(-2deg); }
          40% { transform: translate(2px, -2px) skew(2deg); }
          60% { transform: translate(-2px, -2px) skew(-1deg); }
          80% { transform: translate(2px, 2px) skew(1deg); }
          100% { transform: translate(0) skew(0deg); }
        }
        
        body {
          overflow: hidden;
          margin: 0;
          padding: 0;
        }
        
        /* Disable text selection */
        * {
          user-select: none;
          -webkit-user-select: none;
        }
      `}</style>

      {/* HIDDEN AUDIO ELEMENTS - AUTOPLAY RECORDINGS */}
      <audio ref={audioRef1} loop preload="auto">
        <source src="/Recording (2).mp3" type="audio/mpeg" />
      </audio>
      <audio ref={audioRef2} loop preload="auto">
        <source src="/Recording (3).mp3" type="audio/mpeg" />
      </audio>
      
      {/* MOANING SOUND - PLAYS ON BUTTON CLICK */}
      <audio ref={moaningRef} preload="auto" loop>
        <source src="/Voicy_Loud Moaning.mp3" type="audio/mpeg" />
      </audio>
      
      {/* BUSS SOUND - PLAYS ON BUTTON CLICK */}
      <audio ref={bussRef} preload="auto" loop>
        <source src="/Voicy_I'm about to bus.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default TartorGateway;