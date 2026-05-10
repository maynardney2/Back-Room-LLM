"use client";
import { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play, Subtitles, Volume2 } from "lucide-react";

const SAMPLE = "https://www.w3.org/2010/05/sintel/trailer.mp4";

export function VideoPlayer({
  src = SAMPLE,
  preventSkip = false,
  onComplete,
}: {
  src?: string;
  preventSkip?: boolean;
  onComplete?: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [captions, setCaptions] = useState(false);
  const lastValidTime = useRef(0);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onTime = () => {
      setProgress((v.currentTime / Math.max(v.duration, 1)) * 100);
      // Anti-skip: if forward seek detected, snap back
      if (preventSkip && v.currentTime - lastValidTime.current > 2) {
        v.currentTime = lastValidTime.current;
      } else {
        lastValidTime.current = v.currentTime;
      }
    };
    const onEnd = () => {
      setPlaying(false);
      onComplete?.();
    };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnd);
    };
  }, [preventSkip, onComplete]);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  function changeSpeed() {
    const v = ref.current;
    if (!v) return;
    const next = speed === 2 ? 0.5 : speed + 0.25;
    v.playbackRate = next;
    setSpeed(next);
  }

  function toggleFullscreen() {
    const v = ref.current;
    if (!v) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else v.requestFullscreen?.();
  }

  return (
    <div className="group relative aspect-video overflow-hidden rounded-2xl bg-black">
      <video
        ref={ref}
        src={src}
        className="h-full w-full object-cover"
        onClick={toggle}
        playsInline
      />

      {/* Top label */}
      {preventSkip && (
        <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-red-600/90 px-3 py-1 text-xs font-semibold text-white">
          No-skip · required training
        </div>
      )}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-brand-500 transition-[width]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center gap-3 text-white">
          <button onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25">
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" fill="currentColor" />}
          </button>
          <button onClick={changeSpeed} className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur hover:bg-white/25">
            {speed.toFixed(2)}×
          </button>
          <button onClick={() => setCaptions((v) => !v)} className={`grid h-9 w-9 place-items-center rounded-full backdrop-blur hover:bg-white/25 ${captions ? "bg-brand-500" : "bg-white/15"}`}>
            <Subtitles className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 text-white/80">
            <Volume2 className="h-4 w-4" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              defaultValue={1}
              className="h-1 w-24 accent-brand-500"
              onChange={(e) => {
                if (ref.current) ref.current.volume = Number(e.target.value);
              }}
            />
          </div>
          <span className="ml-auto text-xs text-white/70">{Math.round(progress)}%</span>
          <button onClick={toggleFullscreen} aria-label="Fullscreen" className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur hover:bg-white/25">
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
