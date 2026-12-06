import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { REELS } from "./reels.js";
import { easeOut, Arrow } from "./motion.jsx";

const WORDS = ["Zero posts.", "Six Reels, cut.", "Ready to post."];
const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Swap() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce()) return;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative block overflow-hidden pb-[0.14em]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={i} className="it inline-flex whitespace-pre text-hot" initial="h" animate="s" exit="x">
          {WORDS[i].split("").map((c, k) => (
            <motion.span key={k} className="inline-block whitespace-pre"
              variants={{ h: { y: "100%", opacity: 0, filter: "blur(8px)" }, s: { y: 0, opacity: 1, filter: "blur(0px)" }, x: { y: "-100%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.22, delay: k * 0.008, ease: "easeIn" } } }}
              transition={{ duration: 0.6, delay: k * 0.022, ease: easeOut }}>{c}</motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Tile({ r, className = "", style, delay }) {
  return (
    <motion.div style={style} className={`absolute ${className}`}>
      <motion.div initial={{ opacity: 0, y: 40, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, delay, ease: easeOut }}
        className="overflow-hidden rounded-[14px] border border-line bg-ink2 shadow-[0_50px_120px_-40px_rgba(0,0,0,.9)]">
        <video src={r.file} poster={r.poster} autoPlay muted loop playsInline className="block aspect-[9/16] w-full object-cover" aria-label={`Reel cut from ${r.client}: ${r.hook}`} />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const ty = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const by = (id) => REELS.find((r) => r.id === id);
  return (
    <section ref={ref} id="top" className="grain relative overflow-hidden pb-20 pt-[128px] sm:pb-28 sm:pt-[160px]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_.95fr]">
        <motion.div style={{ y: ty }}>
          <p className="rise text-[13.5px] font-medium tracking-[0.02em] text-mute">For the Motion Graphics Designer, Video Ads role</p>
          <h1 className="rise kin mt-6 text-[clamp(52px,7.4vw,116px)] leading-[0.94]" style={{ animationDelay: ".06s" }}>
            <span className="block">Nine films.</span>
            <Swap />
          </h1>
          <p className="rise mt-7 max-w-[540px] text-[17.5px] leading-[1.6] text-paper/75" style={{ animationDelay: ".16s" }}>
            Your site has nine finished brand films. The Instagram it links to shows zero posts, and the X link opens someone else's account. I cut six of the films into finished 9:16 Reels with animated type, so the work has somewhere to live.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".24s" }}>
            <a href="#watch" className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-paper px-7 text-[15px] font-medium text-ink transition hover:bg-white active:scale-[.98]">Watch the six <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5" /></a>
            <a href="#links" className="inline-flex h-[52px] items-center justify-center rounded-full border border-line px-7 text-[15px] font-medium transition hover:border-paper/40">What a fan finds today</a>
          </div>
        </motion.div>
        <div className="relative mx-auto h-[470px] w-full max-w-[540px] sm:h-[640px]">
          <Tile r={by("boosts")} delay={0.35} style={{ y: y1, rotate: -6 }} className="left-[1%] top-[80px] w-[44%]" />
          <Tile r={by("protected")} delay={0.5} style={{ y: y3, rotate: 6 }} className="right-[1%] top-[100px] w-[44%]" />
          <Tile r={by("mutiny")} delay={0.2} style={{ y: y2 }} className="left-[25%] top-0 z-10 w-[50%]" />
        </div>
      </div>
    </section>
  );
}
