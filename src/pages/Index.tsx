import { useState, useEffect, useCallback } from "react";

const EMOJIS = ["💩","🤮","👁️","🦷","🪳","🐛","🤢","👹","🧟","💀","🪰","🦠","🧠","👽","🫠"];

const VIRUS_WARNINGS = [
  { title: "⚠️ CRITICAL VIRUS DETECTED ⚠️", message: "Your computer has 847 viruses!!! Click OK to download more!!!", icon: "🦠" },
  { title: "🚨 FBI WARNING 🚨", message: "We know what you Googled last summer. Send 3 pizzas to avoid prosecution.", icon: "👮" },
  { title: "💀 SYSTEM FAILURE 💀", message: "Your hard drive will self-destruct in 10... 9... 8... just kidding. Or am I?", icon: "💣" },
  { title: "🪳 COCKROACH DETECTED 🪳", message: "A cockroach has been found living inside your CPU. It pays no rent.", icon: "🪳" },
  { title: "☢️ RADIATION ALERT ☢️", message: "Your screen is now emitting lethal doses of ugly. Seek shelter immediately.", icon: "☢️" },
  { title: "🧠 IQ TEST RESULTS 🧠", message: "Based on your browsing history, your IQ has decreased by 47 points. Sorry.", icon: "📉" },
  { title: "🔥 FIREWALL BREACHED 🔥", message: "Hackers are downloading your browser history! They're laughing at your searches!", icon: "😈" },
  { title: "💩 SPAM DETECTED 💩", message: "You've won $1,000,000!!! Just send us your credit card, SSN, and firstborn child.", icon: "💰" },
  { title: "👽 ALIEN SIGNAL RECEIVED 👽", message: "Extraterrestrials have seen this website and decided Earth is not worth visiting.", icon: "🛸" },
  { title: "⚡ BATTERY WARNING ⚡", message: "This website is draining your battery, your will to live, and your faith in humanity.", icon: "🪫" },
];

const VirusPopup = ({ warning, onClose, position }: { warning: typeof VIRUS_WARNINGS[0]; onClose: () => void; position: { x: number; y: number } }) => (
  <div
    className="fixed z-[9999] animate-shake"
    style={{ left: position.x, top: position.y, maxWidth: "340px" }}
  >
    <div className="bg-card border-8 border-double border-border animate-border-rave shadow-[8px_8px_0px_hsl(0,100%,50%)]">
      <div className="animate-bg-seizure px-3 py-2 flex items-center justify-between">
        <span className="font-bold text-sm font-papyrus animate-rainbow truncate">
          {warning.title}
        </span>
        <button
          onClick={onClose}
          className="bg-destructive text-destructive-foreground px-2 font-bold border-2 border-border text-xs hover:animate-spin-fast"
        >
          ✕
        </button>
      </div>
      <div className="bg-card p-4 text-center">
        <div className="text-6xl animate-grow-shrink mb-3">{warning.icon}</div>
        <p className="text-card-foreground font-bold font-papyrus text-sm animate-jitter">
          {warning.message}
        </p>
        <div className="flex gap-2 mt-4 justify-center flex-wrap">
          <button
            onClick={onClose}
            className="bg-primary text-primary-foreground px-4 py-2 border-4 border-accent font-bold text-xs animate-wobble font-papyrus"
          >
            OK I'M SCARED
          </button>
          <button
            onClick={onClose}
            className="bg-accent text-accent-foreground px-4 py-2 border-4 border-primary font-bold text-xs animate-wobble font-papyrus"
          >
            HELP ME
          </button>
          <button
            onClick={onClose}
            className="bg-secondary text-secondary-foreground px-4 py-2 border-4 border-border font-bold text-xs animate-wobble font-papyrus"
          >
            IGNORE (bad idea)
          </button>
        </div>
      </div>
    </div>
  </div>
);

type PopupState = { id: number; warning: typeof VIRUS_WARNINGS[0]; position: { x: number; y: number } };

const FloatingEmoji = ({ emoji, style }: { emoji: string; style: React.CSSProperties }) => (
  <div className="fixed pointer-events-none text-4xl animate-float-chaos z-50" style={style}>
    {emoji}
  </div>
);

const Index = () => {
  const [clicks, setClicks] = useState(0);
  const [guestbook, setGuestbook] = useState<string[]>([
    "gr8 site!!! made me physically ill - xXx_DarkAngel_xXx",
    "i can feel my eyes bleeding - CoolDude99",
    "my therapist told me to stop visiting this page - anonymous",
    "WHY - someone's mom",
    "i showed this to my doctor and they prescribed me glasses removal surgery - websurf3r",
  ]);
  const [newEntry, setNewEntry] = useState("");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [floatingEmojis] = useState(() =>
    Array.from({ length: 20 }, (_, i) => ({
      emoji: EMOJIS[i % EMOJIS.length],
      style: {
        top: `${Math.random() * 90}%`,
        left: `${Math.random() * 90}%`,
        animationDelay: `${Math.random() * 3}s`,
        animationDuration: `${2 + Math.random() * 4}s`,
        fontSize: `${20 + Math.random() * 40}px`,
        opacity: 0.6 + Math.random() * 0.4,
      },
    }))
  );
  const [popups, setPopups] = useState<PopupState[]>([]);
  const popupIdRef = useState(0);

  const spawnPopup = useCallback(() => {
    const warning = VIRUS_WARNINGS[Math.floor(Math.random() * VIRUS_WARNINGS.length)];
    const x = Math.random() * (window.innerWidth - 360);
    const y = Math.random() * (window.innerHeight - 300);
    const id = popupIdRef[0]++;
    setPopups(prev => [...prev, { id, warning, position: { x: Math.max(10, x), y: Math.max(10, y) } }]);
  }, [popupIdRef]);

  const closePopup = useCallback((id: number) => {
    setPopups(prev => prev.filter(p => p.id !== id));
    // Closing one spawns two more after a short delay 😈
    setTimeout(() => { spawnPopup(); spawnPopup(); }, 800);
  }, [spawnPopup]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setTilt({
        x: (e.clientX / window.innerWidth - 0.5) * 5,
        y: (e.clientY / window.innerHeight - 0.5) * 5,
      });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  // Spawn popups every 5 seconds
  useEffect(() => {
    const interval = setInterval(spawnPopup, 5000);
    // Spawn first one after 2 seconds
    const timeout = setTimeout(spawnPopup, 2000);
    return () => { clearInterval(interval); clearTimeout(timeout); };
  }, [spawnPopup]);

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-hidden relative"
      style={{
        transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        backgroundImage: `
          repeating-linear-gradient(45deg, transparent, transparent 20px, hsla(0,100%,50%,0.15) 20px, hsla(0,100%,50%,0.15) 40px),
          repeating-linear-gradient(-45deg, transparent, transparent 20px, hsla(120,100%,50%,0.15) 20px, hsla(120,100%,50%,0.15) 40px),
          repeating-linear-gradient(90deg, transparent, transparent 15px, hsla(240,100%,50%,0.1) 15px, hsla(240,100%,50%,0.1) 30px)
        `,
      }}
    >
      {/* VIRUS POPUPS OF DOOM */}
      {popups.map(popup => (
        <VirusPopup key={popup.id} warning={popup.warning} onClose={() => closePopup(popup.id)} position={popup.position} />
      ))}

      {/* Floating emoji nightmare */}
      {floatingEmojis.map((e, i) => (
        <FloatingEmoji key={i} {...e} />
      ))}

      {/* Seizure marquee stack */}
      <div className="animate-bg-seizure py-1 border-y-8 border-primary animate-border-rave overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-3xl font-bold text-foreground animate-text-glitch">
          🚨🚨🚨 W A R N I N G: THIS WEBSITE MAY CAUSE PERMANENT EYE DAMAGE 🚨🚨🚨 PROCEED AT YOUR OWN RISK 🚨🚨🚨 NO REFUNDS ON LOST BRAIN CELLS 🚨🚨🚨 YOU HAVE BEEN WARNED 🚨🚨🚨
        </div>
      </div>
      <div className="bg-primary py-1 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-xl font-bold text-primary-foreground" style={{ animationDirection: "reverse", animationDuration: "7s" }}>
          💀💀💀 UNDER CONSTRUCTION SINCE THE DAWN OF TIME 💀💀💀 ABANDON ALL HOPE YE WHO SCROLL HERE 💀💀💀 CERTIFIED 100% ORGANIC FREE-RANGE UGLY 💀💀💀
        </div>
      </div>

      {/* HEADER FROM HELL */}
      <header className="text-center py-10 bg-card border-b-[16px] border-double border-accent animate-jitter">
        <h1
          className="text-7xl md:text-8xl font-bold animate-rainbow font-papyrus animate-wobble"
          style={{ letterSpacing: "-3px", lineHeight: "0.9", wordSpacing: "15px" }}
        >
          ~*~☠️ wElCoMe 2 tHe UGLY ZONE ☠️~*~
        </h1>
        <p className="text-4xl text-card-foreground animate-blink mt-6 animate-shake font-papyrus">
          ⚠️ BEST VIEWED WITH YOUR EYES CLOSED ⚠️
        </p>
        <div className="flex justify-center gap-1 mt-6 text-5xl">
          {["🤮","💩","🪳","👁️","🦷","🧠","🪰","🤢","👹","🦠"].map((e, i) => (
            <span key={i} className={i % 2 === 0 ? "animate-spin-fast" : "animate-grow-shrink"} style={{ animationDelay: `${i * 0.1}s` }}>{e}</span>
          ))}
        </div>
        <div className="mt-4 text-2xl animate-text-glitch text-card-foreground">
          <span className="bg-primary text-primary-foreground px-4 py-1 border-4 border-border animate-border-rave inline-block animate-wobble">
            👁️ YOU ARE VISITOR #
            <span className="animate-rainbow text-3xl font-bold">{Math.floor(Math.random() * 9999)}</span>
            👁️
          </span>
        </div>
      </header>

      {/* NAVIGATION CATASTROPHE */}
      <nav className="animate-bg-seizure py-4 border-y-8 border-dotted border-border animate-border-rave">
        <div className="flex flex-wrap justify-center gap-2">
          {["🏠 HOME", "👤 ABOUT ME", "🐱 MY PETS", "🔗 LINKS", "📖 GUESTBOOK", "💀 SKULL PAGE", "🪳 BUG COLLECTION", "🧠 THOUGHTS"].map((item, i) => (
            <button
              key={item}
              className="bg-card text-card-foreground px-3 py-2 border-4 border-primary font-bold text-base animate-wobble font-papyrus"
              style={{
                transform: `rotate(${(i - 4) * 3}deg)`,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* MAIN HORROR */}
      <div className="max-w-6xl mx-auto py-8 px-4 flex flex-col lg:flex-row gap-8">
        {/* Sidebar of doom */}
        <aside className="lg:w-72 shrink-0 bg-secondary border-8 border-double border-primary p-4 animate-jitter">
          <h2 className="text-3xl font-bold text-secondary-foreground text-center animate-rainbow font-papyrus animate-text-glitch">
            🦠 COOL ZONE 🦠
          </h2>
          <hr className="border-4 border-border my-3 animate-border-rave" />
          <div className="text-center space-y-4">
            <div className="animate-spin-fast inline-block text-6xl">🌐</div>
            <div className="animate-spin-fast inline-block text-6xl" style={{ animationDirection: "reverse" }}>🌍</div>
            
            <p className="text-sm text-secondary-foreground font-bold bg-muted p-2 border-4 border-border animate-border-rave animate-shake">
              This site is <span className="animate-blink text-accent-foreground text-xl">100% HAND-CODED</span> in NOTEPAD while blindfolded!!!!!
            </p>
            
            <div className="border-8 border-double border-accent bg-card p-3 animate-wobble">
              <p className="text-xs text-card-foreground font-bold animate-rainbow">🖱️ USELESS CLICK COUNTER 🖱️</p>
              <button
                onClick={() => setClicks(c => c + 1)}
                className="bg-primary text-primary-foreground px-6 py-3 border-4 border-accent font-bold animate-grow-shrink mt-2 text-xl animate-border-rave"
              >
                CLICK ME!!! ({clicks})
              </button>
              <p className="text-xs text-card-foreground mt-1 animate-blink">
                {clicks > 10 ? "STOP CLICKING!!!" : clicks > 5 ? "WHY ARE YOU STILL CLICKING?!" : "click it. do it."}
              </p>
            </div>

            <div className="text-5xl flex justify-center gap-2 flex-wrap">
              {["⭐","🌙","💫","✨","🌟","⚡"].map((e, i) => (
                <span key={i} className="animate-spin-slow inline-block" style={{ animationDirection: i % 2 === 0 ? "normal" : "reverse", animationDuration: `${0.5 + i * 0.3}s` }}>{e}</span>
              ))}
            </div>

            <div className="bg-accent text-accent-foreground p-3 border-4 border-border animate-border-rave animate-jitter text-sm">
              <p className="font-bold">🎵 NOW PLAYING 🎵</p>
              <p className="animate-rainbow">sandstorm_earrape_remix.midi</p>
              <p className="text-xs mt-1">(you can't turn it off)</p>
            </div>

            <div className="bg-primary text-primary-foreground p-2 border-4 border-border animate-shake text-xs">
              <p className="font-bold">TODAY'S WEATHER:</p>
              <p className="text-3xl">🌪️💩🔥</p>
              <p>Raining feces, 666°F</p>
            </div>
          </div>
        </aside>

        {/* Main column of regret */}
        <main className="flex-1 space-y-8">
          {/* About section */}
          <section className="bg-card border-8 border-double border-secondary p-6 animate-wobble">
            <h2 className="text-5xl font-bold text-card-foreground font-papyrus text-center animate-shake animate-rainbow">
              ★ ABOUT THE WEBMASTER ★
            </h2>
            <div className="mt-6 text-card-foreground space-y-4 text-lg">
              <p>
                Hi!!!! My name is <span className="animate-rainbow font-bold text-3xl font-papyrus animate-text-glitch inline-block">W3bMaStEr_oF_dOoM</span> and this is my MASTERPIECE!!!!
              </p>
              <p className="bg-muted text-muted-foreground p-3 border-4 border-border animate-border-rave animate-jitter">
                I created this website to PUNISH everyone who said my GeoCities page wasn't "professional enough"!!! WHO'S LAUGHING NOW?!?!?! 😈😈😈
              </p>
              <p>
                I like: 💻 destroying retinas, 🍕 comic sans, 🐱 animated GIFs, and ✨ MAXIMUM CHAOS!!!!
              </p>

              <table className="w-full border-collapse border-8 border-double border-accent animate-border-rave">
                <thead>
                  <tr className="animate-bg-seizure">
                    <th className="border-4 border-primary p-3 text-xl font-papyrus animate-rainbow">STAT</th>
                    <th className="border-4 border-primary p-3 text-xl font-papyrus animate-rainbow">VALUE</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Age", "Old enough to know better"],
                    ["Fav Color", "ALL OF THEM AT ONCE"],
                    ["Fav Food", "Raw HTML"],
                    ["AIM Name", "xX_Cr1nGeL0rD_Xx"],
                    ["Brain Cells", "ERROR: NOT FOUND"],
                    ["CSS Skills", "What is CSS?"],
                    ["Enemies", "Good taste"],
                  ].map(([stat, val], i) => (
                    <tr key={stat} className={i % 2 === 0 ? "bg-muted animate-jitter" : "bg-accent animate-shake"}>
                      <td className="border-4 border-primary p-2 font-bold">{stat}</td>
                      <td className="border-4 border-primary p-2 animate-rainbow">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Disturbing facts */}
          <section className="bg-primary border-8 border-dotted border-card p-6 animate-jitter animate-border-rave">
            <h2 className="text-4xl font-bold text-primary-foreground font-papyrus text-center animate-blink">
              🧠 DISTURBING FACTS 🧠
            </h2>
            <ul className="mt-4 space-y-3">
              {[
                "You blink about 28,000 times a day. Each blink on this page costs 1 brain cell.",
                "The average person swallows 8 spiders in their lifetime. This website attracts 8 more.",
                "Your phone has 10x more bacteria than a toilet seat. This website has 10x more than your phone.",
                "There are more possible chess games than atoms in the universe. There are more ugly pixels on this page than both combined.",
                "A cockroach can live for a week without its head. It would still refuse to visit this website.",
              ].map((fact, i) => (
                <li key={i} className="bg-card text-card-foreground p-3 border-4 border-secondary animate-wobble font-bold" style={{ transform: `rotate(${(i - 2) * 2}deg)`, animationDelay: `${i * 0.2}s` }}>
                  🪳 {fact}
                </li>
              ))}
            </ul>
          </section>

          {/* Guestbook */}
          <section className="bg-muted border-8 border-dashed border-primary p-6 animate-wobble animate-border-rave">
            <h2 className="text-4xl font-bold text-muted-foreground font-papyrus text-center animate-blink animate-text-glitch">
              📖 GUESTBOOK OF SUFFERING 📖
            </h2>
            <div className="mt-4 space-y-2">
              {guestbook.map((entry, i) => (
                <div
                  key={i}
                  className="bg-card border-4 border-secondary p-3 text-card-foreground text-sm animate-jitter font-bold"
                  style={{ transform: `rotate(${(i % 2 === 0 ? 1 : -1) * (1 + i * 0.5)}deg)` }}
                >
                  💬 {entry}
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2 flex-col sm:flex-row">
              <input
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                placeholder="Express your SUFFERING!!!"
                className="flex-1 border-8 border-double border-primary bg-input text-foreground p-3 font-bold text-lg animate-border-rave font-papyrus"
              />
              <button
                onClick={() => {
                  if (newEntry.trim()) {
                    setGuestbook([...guestbook, `${newEntry} - visitor_${Math.floor(Math.random() * 9999)}`]);
                    setNewEntry("");
                  }
                }}
                className="bg-destructive text-destructive-foreground px-8 py-3 border-8 border-double border-accent font-bold animate-shake text-xl font-papyrus animate-border-rave"
              >
                SUBMIT YOUR PAIN!!!
              </button>
            </div>
          </section>

          {/* Cool Links */}
          <section className="bg-accent border-8 border-solid border-border p-6 animate-jitter animate-border-rave">
            <h2 className="text-4xl font-bold text-accent-foreground font-papyrus text-center animate-rainbow animate-shake">
              🔗 LINKS THAT SHOULD NOT EXIST 🔗
            </h2>
            <ul className="mt-4 space-y-3 text-center">
              {[
                "Download more RAM (100% REAL) (NOT CLICKBAIT)",
                "FREE iPod Nano (just enter your SSN)",
                "How to unsee a website (DOCTORS HATE THIS)",
                "My other website (somehow worse)",
                "Report this website to the authorities",
                "Eye bleach (you'll need it)",
                "Petition to delete the internet",
              ].map((link, i) => (
                <li key={link} style={{ transform: `rotate(${(i - 3) * 3}deg)` }}>
                  <span className="text-primary underline font-bold cursor-pointer animate-rainbow text-xl font-papyrus animate-text-glitch inline-block">
                    👉 {link} 👈
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>

      {/* FOOTER OF DESPAIR */}
      <footer className="animate-bg-seizure border-t-[16px] border-double border-border py-10 text-center animate-border-rave">
        <p className="text-foreground text-xl font-bold font-papyrus animate-text-glitch">
          © 1997-∞ W3bMaStEr_oF_dOoM. All rights cursed.
        </p>
        <p className="text-foreground text-sm mt-2 animate-rainbow">
          Made with 💀 in Notepad | Powered by pure hatred | Best viewed NEVER
        </p>
        <div className="flex justify-center gap-2 mt-6 text-4xl flex-wrap">
          {["🏗️","⚠️","☣️","🚧","💀","🪳","🤮","☢️","🏗️","⚠️"].map((e, i) => (
            <span key={i} className={i % 3 === 0 ? "animate-spin-fast" : i % 3 === 1 ? "animate-blink" : "animate-grow-shrink"} style={{ animationDelay: `${i * 0.1}s` }}>{e}</span>
          ))}
        </div>
        <p className="text-sm text-foreground mt-6 animate-blink font-bold bg-card inline-block px-4 py-2 border-4 border-border animate-border-rave">
          ⚠️ LAST UPDATED: WHEN THE SUN WAS YOUNG ⚠️
        </p>
        <p className="text-xs text-foreground mt-4 font-bold">
          If you made it this far, congratulations. You are now legally blind.
        </p>
      </footer>
    </div>
  );
};

export default Index;
