import { useState } from "react";

const visitorCount = Math.floor(Math.random() * 999) + 1;

const Index = () => {
  const [clicks, setClicks] = useState(0);
  const [guestbook, setGuestbook] = useState<string[]>([
    "gr8 site!!! - xXx_DarkAngel_xXx",
    "how do i download more RAM?? - CoolDude99",
    "FIRST!!!! - anonymous",
  ]);
  const [newEntry, setNewEntry] = useState("");

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Marquee Banner */}
      <div className="bg-primary py-2 border-y-4 border-accent overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-2xl font-bold text-primary-foreground">
          🚧🚧🚧 WELCOME TO THE BEST WEBSITE EVER!!! 🚧🚧🚧 UNDER CONSTRUCTION SINCE 1997 🚧🚧🚧 YOU ARE VISITOR #{visitorCount} 🚧🚧🚧 PLEASE SIGN MY GUESTBOOK 🚧🚧🚧
        </div>
      </div>

      {/* Header */}
      <header className="text-center py-8 bg-card border-b-8 border-dashed border-secondary">
        <h1 className="text-6xl font-bold animate-rainbow font-papyrus drop-shadow-[3px_3px_0px_hsl(var(--primary))]">
          ~*~WeLcOmE tO mY hOmEpAgE~*~
        </h1>
        <p className="text-3xl text-muted-foreground animate-blink mt-4">
          ☆★☆ Best viewed in Internet Explorer 4.0 at 800x600 ☆★☆
        </p>
        <div className="flex justify-center gap-2 mt-4 text-4xl animate-shake">
          <span>🔥</span><span>💀</span><span>🔥</span><span>💀</span><span>🔥</span>
        </div>
      </header>

      {/* Navigation - ugly table-based feel */}
      <nav className="bg-secondary py-3 border-y-4 border-dotted border-primary">
        <div className="flex flex-wrap justify-center gap-1">
          {["HOME", "ABOUT ME", "MY PETS", "COOL LINKS", "WEBRINGS", "GUESTBOOK"].map((item) => (
            <button
              key={item}
              className="bg-accent text-accent-foreground px-4 py-2 border-4 border-primary font-bold text-sm hover:bg-destructive hover:text-destructive-foreground"
              style={{ fontFamily: "Comic Sans MS, cursive" }}
            >
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* Main content area */}
      <div className="max-w-5xl mx-auto py-8 px-4 flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <aside className="lg:w-64 shrink-0 bg-card border-4 border-double border-secondary p-4">
          <h2 className="text-2xl font-bold text-card-foreground text-center animate-rainbow font-papyrus">
            COOL STUFF
          </h2>
          <hr className="border-2 border-primary my-2" />
          <div className="text-center space-y-3">
            <div className="animate-spin-slow inline-block text-5xl">🌐</div>
            <p className="text-sm text-card-foreground font-bold">
              This site is <span className="animate-blink text-primary">100% HAND CODED</span> in Notepad!!
            </p>
            <div className="border-4 border-accent bg-background p-2">
              <p className="text-xs text-foreground font-bold">CLICK COUNTER</p>
              <button
                onClick={() => setClicks(c => c + 1)}
                className="bg-primary text-primary-foreground px-4 py-2 border-4 border-accent font-bold animate-grow-shrink mt-1"
              >
                CLICK ME!!! ({clicks})
              </button>
            </div>
            <div className="text-4xl space-x-1">
              <span className="animate-spin-slow inline-block">⭐</span>
              <span className="animate-spin-slow inline-block" style={{ animationDirection: "reverse" }}>🌙</span>
              <span className="animate-spin-slow inline-block">⭐</span>
            </div>
            <p className="text-xs bg-secondary text-secondary-foreground p-2 border-2 border-primary">
              🎵 MIDI playing: sandstorm.mid 🎵
            </p>
          </div>
        </aside>

        {/* Main column */}
        <main className="flex-1 space-y-6">
          {/* About section */}
          <section className="bg-destructive border-4 border-double border-foreground p-6">
            <h2 className="text-4xl font-bold text-destructive-foreground font-papyrus text-center animate-shake">
              ★ ABOUT ME ★
            </h2>
            <div className="mt-4 text-destructive-foreground space-y-3">
              <p className="text-lg">
                Hi!!!! My name is <span className="animate-rainbow font-bold text-2xl">W3bMaStEr_2000</span> and this is my AWESOME website!!!!
              </p>
              <p>
                I like: computers 💻, pizza 🍕, my cat Whiskers 🐱, and HTML!!!
              </p>
              <p>
                I HATE: homework 📚, broccoli 🥦, and people who steal my GIFs!!!!! 😡😡😡
              </p>
              <table className="w-full border-collapse mt-4 border-4 border-accent">
                <thead>
                  <tr className="bg-secondary">
                    <th className="border-2 border-primary p-2 text-secondary-foreground">STAT</th>
                    <th className="border-2 border-primary p-2 text-secondary-foreground">VALUE</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Age", "13 and 3/4"],
                    ["Fav Color", "ALL OF THEM!!!"],
                    ["Fav Food", "Pizza (duh)"],
                    ["AIM Screenname", "xX_CoolKid_Xx"],
                    ["IQ", "Over 9000!!!"],
                  ].map(([stat, val]) => (
                    <tr key={stat} className="bg-card odd:bg-muted">
                      <td className="border-2 border-primary p-2 font-bold text-card-foreground">{stat}</td>
                      <td className="border-2 border-primary p-2 text-card-foreground">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Guestbook */}
          <section className="bg-muted border-4 border-dashed border-accent p-6">
            <h2 className="text-3xl font-bold text-muted-foreground font-papyrus text-center animate-blink">
              📖 SIGN MY GUESTBOOK 📖
            </h2>
            <div className="mt-4 space-y-2">
              {guestbook.map((entry, i) => (
                <div key={i} className="bg-card border-2 border-primary p-2 text-card-foreground text-sm">
                  {entry}
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <input
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                placeholder="Write something COOL!!!"
                className="flex-1 border-4 border-primary bg-input text-foreground p-2 font-bold"
              />
              <button
                onClick={() => {
                  if (newEntry.trim()) {
                    setGuestbook([...guestbook, newEntry]);
                    setNewEntry("");
                  }
                }}
                className="bg-primary text-primary-foreground px-6 py-2 border-4 border-accent font-bold animate-shake"
              >
                SUBMIT!!!
              </button>
            </div>
          </section>

          {/* Cool Links */}
          <section className="bg-accent border-4 border-solid border-primary p-6">
            <h2 className="text-3xl font-bold text-accent-foreground font-papyrus text-center">
              🔗 COOL LINKS 🔗
            </h2>
            <ul className="mt-4 space-y-2 text-center">
              {[
                "Download more RAM here!!!",
                "FREE email!! (HoTmAiL.CoM)",
                "My friend's website (also ugly)",
                "HOW TO MAKE UR OWN WEBSITE",
                "Win a FREE iPod Nano!!!!!",
              ].map((link) => (
                <li key={link}>
                  <span className="text-primary underline font-bold cursor-pointer hover:text-secondary animate-rainbow text-lg">
                    👉 {link} 👈
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-secondary border-t-8 border-dotted border-primary py-8 text-center">
        <p className="text-secondary-foreground text-sm">
          © 1997-2026 W3bMaStEr_2000. All rights reserved. DO NOT STEAL!!!!!
        </p>
        <p className="text-secondary-foreground text-xs mt-2">
          Made with 💖 in Notepad | Best viewed with eyes closed
        </p>
        <div className="flex justify-center gap-4 mt-4 text-3xl">
          <span className="animate-spin-slow">🏗️</span>
          <span className="animate-blink">⚠️</span>
          <span className="animate-spin-slow" style={{ animationDirection: "reverse" }}>🏗️</span>
          <span className="animate-blink">⚠️</span>
          <span className="animate-spin-slow">🏗️</span>
        </div>
        <p className="text-xs text-secondary-foreground mt-4 animate-rainbow font-bold">
          ★ You are visitor #{visitorCount}! ★ Last updated: January 1st, 1997 ★
        </p>
      </footer>
    </div>
  );
};

export default Index;
