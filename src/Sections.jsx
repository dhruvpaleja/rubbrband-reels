import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { REELS } from "./reels.js";
import { easeOut, Reveal, Arrow } from "./motion.jsx";

export function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-8 items-center justify-center bg-hot px-4 text-center text-[12.5px] font-medium text-white">
      Concept by Dhruv Paleja · not Rubbrband's official site
    </div>
  );
}

export function Nav() {
  const [s, setS] = useState(false);
  useEffect(() => { const f = () => setS(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <nav className={`fixed inset-x-0 top-8 z-50 transition-colors duration-500 ${s ? "border-b border-line bg-ink/80 backdrop-blur-md" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="kin text-[22px]">rubbrband <span className="it text-[18px] font-normal tracking-normal text-mute">recut</span></a>
        <div className="hidden items-center gap-8 text-[14px] text-paper/70 sm:flex">
          <a href="#links" className="hover:text-paper">The gap</a>
          <a href="#watch" className="hover:text-paper">The six</a>
          <a href="#grid" className="hover:text-paper">The feed</a>
          <a href="#rules" className="hover:text-paper">How I'd run it</a>
        </div>
        <a href="#final" className="rounded-full border border-line px-4 py-2 text-[13.5px] font-medium transition hover:border-paper/40">Talk to Dhruv</a>
      </div>
    </nav>
  );
}

const STILLS = [
  ["mutiny-19", "Mutiny", "Launch"], ["boosts-11_5", "Novig", "Boosts"], ["commure-7_5", "Commure", "Voice Agents"], ["protected-0_4", "Novig", "Protected Markets"],
  ["paraform-21", "Paraform", "Hiring Intelligence"], ["nooks-11_5", "Nooks", "Node"], ["marble-3", "Marble", "Launch"], ["novig-nationwide-6", "Novig", "Novig Nationwide"],
  ["protected-47", "Novig", "Protected Markets"], ["novig-points-8", "Novig", "Novig Points"], ["mutiny-56", "Mutiny", "Launch"], ["nooks-24", "Nooks", "Node"],
];

export function Marquee() {
  const row = [...STILLS, ...STILLS];
  return (
    <section aria-label="Stills from Rubbrband's films" className="marquee overflow-hidden border-y border-line py-6">
      <div className="track flex w-max gap-4" style={{ animation: "ticker 70s linear infinite" }}>
        {row.map(([f, c, t], k) => (
          <figure key={k} className="w-[260px] shrink-0 sm:w-[320px]">
            <img src={`./img/${f}.jpg`} alt={`Still from ${t} for ${c}`} loading="lazy" className="aspect-video w-full rounded-[10px] object-cover" />
            <figcaption className="mt-2 flex justify-between text-[12.5px] text-mute"><span className="text-paper/80">{c}</span><span>{t}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const LINKS = [
  { k: "Portfolio", url: "rubbrband.com/portfolio", ok: true, what: "Nine finished films: Novig, Mutiny, Nooks, Commure, Paraform, Marble. This part works beautifully." },
  { k: "Instagram", url: "instagram.com/rubbrband", ok: false, what: "0 posts, 0 followers when I opened it on 6 Dec. A brand that sees your film and taps through finds an empty grid." },
  { k: "X", url: "x.com/rubbrband", ok: false, what: "Opens @Rubbrband, a personal account named Benjamin Earley: two posts, both Dropbox referral links from July 2013. Your real account, @rubbrbandHQ, has 1,663 followers and a pinned film at 434K views, and nothing links to it. Its last post is 21 Sep: \"New commercials dropping in October.\"" },
];

export function Links() {
  const [i, setI] = useState(1);
  return (
    <section id="links" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <p className="text-[13.5px] font-medium text-mute">What a fan finds today</p>
          <h2 className="kin mt-4 text-[clamp(38px,4.6vw,68px)] leading-[0.98]">The films are great. <span className="it font-normal tracking-normal text-paper/60">The links go nowhere.</span></h2>
          <p className="mt-6 max-w-[460px] text-[16.5px] leading-[1.65] text-paper/70">Your footer has three doors. I opened each one the way a CMO would after watching Boosts. Tap them.</p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-[18px] border border-line bg-ink2 p-2">
            <div className="flex gap-1 rounded-[12px] bg-ink p-1" role="tablist">
              {LINKS.map((l, k) => (
                <button key={l.k} role="tab" aria-selected={i === k} onClick={() => setI(k)}
                  className={`relative flex-1 rounded-[9px] px-3 py-3 text-[14.5px] font-medium transition ${i === k ? "text-ink" : "text-paper/60 hover:text-paper"}`}>
                  {i === k && <motion.span layoutId="lk" className="absolute inset-0 rounded-[9px] bg-paper" transition={{ duration: 0.5, ease: easeOut }} />}
                  <span className="relative">{l.k}</span>
                </button>
              ))}
            </div>
            <div className="min-h-[220px] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 12, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8, filter: "blur(4px)" }} transition={{ duration: 0.45, ease: easeOut }}>
                  <p className="font-mono text-[13px] text-mute">{LINKS[i].url}</p>
                  <p className={`kin mt-4 text-[34px] leading-none ${LINKS[i].ok ? "text-paper" : "text-hot"}`}>{LINKS[i].ok ? "Works." : "Dead end."}</p>
                  <p className="mt-4 max-w-[520px] text-[16.5px] leading-[1.6] text-paper/80">{LINKS[i].what}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function sentences(beats) {
  const out = []; let cur = null;
  for (const [t, s] of beats) {
    if (!cur) cur = [t, s]; else cur[1] += " " + s;
    if (/[.?!]$/.test(s)) { out.push(cur); cur = null; }
  }
  if (cur) out.push(cur);
  return out;
}

export function Watch({ sel, setSel }) {
  const r = REELS[sel];
  const v = useRef(null);
  const [t, setT] = useState(0);
  const [muted, setMuted] = useState(true);
  const lines = useMemo(() => sentences(r.beats), [r]);
  useEffect(() => { setT(0); const el = v.current; if (el) { el.currentTime = 0; el.play().catch(() => {}); } }, [sel]);
  const cur = lines.reduce((a, l, k) => (t >= l[0] ? k : a), 0);
  return (
    <section id="watch" className="border-t border-line bg-ink2/40 py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="text-[13.5px] font-medium text-mute">The six</p>
          <h2 className="kin mt-4 max-w-[860px] text-[clamp(38px,4.6vw,68px)] leading-[0.98]">Finished, not storyboarded. <span className="it font-normal tracking-normal text-paper/60">1080 × 1920, 11 to 26 seconds.</span></h2>
        </Reveal>
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[380px_1fr]">
          <Reveal className="mx-auto w-full max-w-[380px]">
            <div className="relative overflow-hidden rounded-[18px] border border-line bg-ink">
              <video ref={v} key={r.id} src={r.file} poster={r.poster} autoPlay muted={muted} loop playsInline onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} className="block aspect-[9/16] w-full object-cover" aria-label={`Reel: ${r.hook}`} />
              <button onClick={() => setMuted((m) => !m)} className="absolute bottom-4 right-4 rounded-full bg-ink/70 px-3.5 py-2 text-[12.5px] font-medium backdrop-blur transition hover:bg-ink">{muted ? "Sound on" : "Mute"}</button>
            </div>
          </Reveal>
          <div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose a Reel">
              {REELS.map((x, k) => (
                <button key={x.id} role="tab" aria-selected={k === sel} onClick={() => setSel(k)}
                  className={`rounded-full border px-4 py-2 text-[14px] transition ${k === sel ? "border-paper bg-paper text-ink" : "border-line text-paper/70 hover:border-paper/40 hover:text-paper"}`}>
                  {x.client} · {x.film}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={r.id} initial={{ opacity: 0, y: 14, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(4px)" }} transition={{ duration: 0.5, ease: easeOut }}>
                <h3 className="kin mt-9 text-[clamp(30px,3.4vw,46px)] leading-[1.02]">{r.hook}</h3>
                <p className="mt-3 text-[14.5px] text-mute">Cut from {r.client}'s {r.film} film ({r.src}) · {r.len}s with the end card · {r.spoken ? "word-by-word captions from the voiceover" : "no dialogue, so type carries it"}</p>
                <ol className="mt-8 border-t border-line" data-lenis-prevent>
                  {lines.map(([s, txt], k) => (
                    <li key={k}>
                      <button onClick={() => { if (v.current) { v.current.currentTime = s; v.current.play().catch(() => {}); } }}
                        className={`flex w-full items-baseline gap-5 border-b border-line py-3.5 text-left transition ${k === cur ? "text-paper" : "text-paper/45 hover:text-paper/80"}`}>
                        <span className="tnum w-12 shrink-0 font-mono text-[12.5px] text-mute">0:{String(Math.floor(s)).padStart(2, "0")}</span>
                        <span className="text-[16.5px] leading-[1.5]">{txt}</span>
                        {k === cur && <motion.span layoutId="dot" className="ml-auto h-2 w-2 shrink-0 self-center rounded-full bg-hot" />}
                      </button>
                    </li>
                  ))}
                </ol>
                <a href={r.file} download className="mt-7 inline-flex items-center gap-2 text-[14.5px] font-medium text-paper/80 underline decoration-line underline-offset-4 hover:text-paper">Download this Reel (MP4) <Arrow className="h-3.5 w-3.5" /></a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const NEXT = [["nooks-11_5", "Nooks · Node"], ["novig-nationwide-6", "Novig · Nationwide"], ["novig-points-8", "Novig · Points"]];

export function Grid({ onPick }) {
  return (
    <section id="grid" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
        <Reveal>
          <p className="text-[13.5px] font-medium text-mute">The feed</p>
          <h2 className="kin mt-4 text-[clamp(38px,4.6vw,68px)] leading-[0.98]">Your first nine posts, <span className="it font-normal tracking-normal text-paper/60">already shot.</span></h2>
          <p className="mt-6 max-w-[440px] text-[16.5px] leading-[1.65] text-paper/70">Six are done above. The last three are the films I'd cut next. Hover to play, tap to open one in the player.</p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {REELS.map((r, k) => <Post key={r.id} r={r} onClick={() => onPick(k)} />)}
            {NEXT.map(([f, l]) => (
              <div key={f} className="relative aspect-[3/4] overflow-hidden rounded-[6px] bg-ink2">
                <img src={`./img/${f}.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-45 grayscale" />
                <span className="absolute inset-x-0 bottom-0 p-2.5 text-[11.5px] font-medium leading-tight text-paper/85 sm:p-3 sm:text-[13px]">Next: {l}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Post({ r, onClick }) {
  const v = useRef(null);
  return (
    <button onClick={onClick} onMouseEnter={() => v.current?.play().catch(() => {})} onMouseLeave={() => { if (v.current) { v.current.pause(); v.current.currentTime = 0; } }}
      className="group relative aspect-[3/4] overflow-hidden rounded-[6px] bg-ink2 text-left" aria-label={`Open the ${r.client} Reel in the player`}>
      <video ref={v} src={r.file} poster={r.poster} muted loop playsInline preload="none" className="h-full w-full scale-[1.02] object-cover object-[50%_24%] transition duration-700 group-hover:scale-[1.06]" />
      <span className="absolute right-2 top-2 rounded bg-ink/60 px-1.5 py-0.5 font-mono text-[10.5px] backdrop-blur">0:{String(Math.round(r.len)).padStart(2, "0")}</span>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-2.5 text-[11.5px] font-medium leading-tight sm:p-3 sm:text-[13px]">{r.client} · {r.film}</span>
    </button>
  );
}

const RULES = [
  ["Every film ships with three cuts.", "The spot goes to the client; the 9:16 cuts go to your feed the same week, while the client is still sharing it."],
  ["The hook is words, in frame one.", "Your films open on mood. A feed scrolls past mood, so the first frame says what the film is about before the logo."],
  ["Captions on everything.", "Most people watch muted. Your voiceovers are the best writing on the page; make them readable."],
  ["Name the client in the first line.", "RUBBRBAND × MUTINY at the top gives their team a reason to repost, and their audience is the one you want."],
];

export function Rules() {
  return (
    <section id="rules" className="border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <p className="text-[13.5px] font-medium text-mute">How I'd run it</p>
          <h2 className="kin mt-4 max-w-[820px] text-[clamp(38px,4.6vw,68px)] leading-[0.98]">Four rules, <span className="it font-normal tracking-normal text-paper/60">used on all six.</span></h2>
        </Reveal>
        <div className="mt-14 border-t border-line">
          {RULES.map(([h, p], k) => (
            <Reveal key={h} delay={k * 0.05}>
              <div className="grid gap-3 border-b border-line py-8 sm:grid-cols-[80px_1fr_1.2fr] sm:gap-8">
                <span className="tnum font-mono text-[13px] text-mute">0{k + 1}</span>
                <h3 className="kin text-[26px] leading-[1.1] sm:text-[30px]">{h}</h3>
                <p className="text-[16.5px] leading-[1.65] text-paper/70">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section id="final" className="grain relative overflow-hidden border-t border-line py-28 sm:py-40">
      <div className="mx-auto max-w-[1280px] px-5 text-left sm:px-8">
        <Reveal>
          <h2 className="kin max-w-[1000px] text-[clamp(44px,6.4vw,100px)] leading-[0.95]">The six are yours. <span className="it font-normal tracking-normal text-hot">Free.</span></h2>
          <p className="mt-7 max-w-[560px] text-[17px] leading-[1.65] text-paper/75">I'm Dhruv Paleja: two years cutting short-form video, five years building for the web (this page included). I can join immediately, remote, on contract. If they're useful, post them. If you want more like them, let's talk this week.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="mailto:chindhru@gmail.com?subject=Rubbrband%20Reels" className="group inline-flex h-[54px] items-center justify-center gap-2 rounded-full bg-paper px-8 text-[15.5px] font-medium text-ink transition hover:bg-white active:scale-[.98]">Email Dhruv <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
            <a href="https://github.com/dhruvpaleja/rubbrband-reels" className="inline-flex h-[54px] items-center justify-center rounded-full border border-line px-8 text-[15.5px] font-medium transition hover:border-paper/40">Render script on GitHub</a>
          </div>
        </Reveal>
      </div>
      <footer className="mx-auto mt-24 max-w-[1280px] px-5 text-[12.5px] leading-[1.7] text-mute sm:px-8">
        A concept by Dhruv Paleja, not affiliated with Rubbrband. Footage from Rubbrband's own portfolio films, publicly served on rubbrband.com, recut for this proposal. Links checked 6 Dec 2026.
      </footer>
    </section>
  );
}
