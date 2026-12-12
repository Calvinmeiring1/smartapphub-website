import { useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { Pause, Play } from "lucide-react";

const lunaClip = "/media/sitters-background.mp4";
const catsClip = "/media/sitters-cozy-cats.mp4";
const mobileClip = "/media/sitters-mobile-background.mp4?v=2";
const mobileCatsStart = 20;
const lunaPoster = "/media/sitters-intro-poster.webp";
const catsPoster = "/media/sitters-cozy-cats.webp";

export default function SittersBackground({ catsActive, setCatsActive }: {
  catsActive: boolean;
  setCatsActive: (active: boolean) => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [mobile, setMobile] = useState(false);
  const clip = mobile ? mobileClip : catsActive ? catsClip : lunaClip;
  const [catsUnavailable, setCatsUnavailable] = useState(false);
  const completedPlays = useRef(0);
  const poster = catsActive ? catsPoster : lunaPoster;
  const framing = mobile
    ? `inset-x-0 top-[73px] h-[calc(100%-73px)] object-cover ${catsActive ? "object-[25%_center]" : "object-[52%_center]"}`
    : catsActive
    ? "inset-x-0 top-[73px] h-[calc(100%-73px)] object-contain object-top md:object-cover md:object-[60%_top]"
    : "inset-0 h-full object-cover object-[60%_center]";
  const [allowed, setAllowed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [fade, setFade] = useState(false);
  const [preference, setPreference] = useState("checking");

  useEffect(() => {
    const narrow = window.matchMedia("(width < 48rem)");
    const update = () => {
      setMobile(narrow.matches);
      completedPlays.current = 0;
      setFade(false);
      setCatsActive(false);
    };
    update();
    narrow.addEventListener("change", update);
    return () => narrow.removeEventListener("change", update);
  }, [setCatsActive]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean; effectiveType?: string };
    }).connection;
    const update = () => {
      const saveData = connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType ?? "");
      setPreference(motion.matches ? "reduced-motion" : saveData ? "save-data" : "normal");
      const playbackAllowed = !motion.matches && !saveData;
      setAllowed(playbackAllowed);
      if (!playbackAllowed) setCatsActive(false);
    };
    update();
    motion.addEventListener("change", update);
    connection?.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      connection?.removeEventListener("change", update);
    };
  }, [setCatsActive]);

  useEffect(() => {
    const sync = () => {
      const player = video.current;
      if (!player) return;
      const story = document.querySelector<HTMLVideoElement>("#sitters-film video");
      const storyPlaying = story && !story.paused && !story.ended;
      if (paused || document.hidden || storyPlaying) player.pause();
      else {
        player.muted = true;
        void player.play().catch((error: unknown) => {
          if (!(error instanceof DOMException && error.name === "AbortError")) setPaused(true);
        });
      }
    };
    const storyPlayback = (event: Event) => {
      if (!(event.target instanceof HTMLVideoElement) || !event.target.closest("#sitters-film")) return;
      sync();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    for (const event of ["play", "pause", "ended"]) document.addEventListener(event, storyPlayback, true);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      for (const event of ["play", "pause", "ended"]) document.removeEventListener(event, storyPlayback, true);
    };
  }, [allowed, paused, clip]);

  return (
    <>
      <div aria-hidden="true" data-background-preference={preference} className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0a0a]">
        {!mobile && catsActive && <img src={poster} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover object-[60%_top] blur-2xl brightness-50" />}
        <img src={allowed ? poster : lunaPoster} alt="" className={`absolute w-full ${framing}`} />
        {allowed && !failed && <video ref={video} src={clip} muted loop={mobile || catsUnavailable} playsInline preload="metadata"
          poster={poster} onPlaying={() => setFade(false)} onTimeUpdate={(event) => {
            const player = event.currentTarget;
            if (mobile) {
              setCatsActive(player.currentTime >= mobileCatsStart);
              return;
            }
            if (!catsUnavailable && completedPlays.current === 1 && player.duration - player.currentTime <= 0.75) {
              setFade(true);
            }
          }} onError={() => {
            setFade(false);
            if (clip === catsClip) {
              completedPlays.current = 0;
              setCatsUnavailable(true);
              setCatsActive(false);
            } else setFailed(true);
          }}
          onEnded={(event) => {
            if (mobile) return;
            if (++completedPlays.current === 2) {
              completedPlays.current = 0;
              setCatsActive(clip === lunaClip);
            } else if (!paused && !document.hidden) {
              const player = event.currentTarget;
              player.currentTime = 0;
              void player.play().catch(() => setPaused(true));
            }
          }}
          className={`absolute w-full ${framing}`} />}
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-[#0a0a0a]/40 to-transparent" />
        <div className={`absolute inset-0 bg-[#0a0a0a] transition-opacity duration-500 motion-reduce:transition-none ${allowed && fade ? "opacity-100" : "opacity-0"}`} />
      </div>
      {!failed && typeof document !== "undefined" && createPortal(<button type="button" onClick={() => {
        const shouldPlay = !allowed || paused;
        // Mount the player before play(), keeping both within the user's tap.
        flushSync(() => {
          setAllowed(true);
          setPaused(!shouldPlay);
        });
        const player = video.current;
        if (!player) return;
        if (!shouldPlay) { player.pause(); return; }
        const story = document.querySelector<HTMLVideoElement>("#sitters-film video");
        if (document.hidden || (story && !story.paused && !story.ended)) return;
        player.muted = true;
        void player.play().catch(() => setPaused(true));
      }}
        aria-label={!allowed || paused ? "Play background animation" : "Pause background animation"}
        className="fixed right-16 top-3.5 z-50 flex size-11 justify-center md:top-auto md:bottom-4 md:right-4 md:h-auto md:w-auto items-center gap-2 rounded-full border border-white/20 bg-black/85 px-3 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-sm hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        {!allowed || paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        <span className="hidden md:inline">{!allowed || paused ? "Play animation" : "Pause animation"}</span>
      </button>, document.body)}
    </>
  );
}
