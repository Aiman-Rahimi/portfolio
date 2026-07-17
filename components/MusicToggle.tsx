"use client";

import { useRef, useState } from "react";
import { ArrowUp, Music, Pause } from "lucide-react";

export default function FloatingActions() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = 1;
      try {
        await audio.play();
        setPlaying(true);
      } catch (e) {
        console.log("Autoplay blocked");
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/bg-music.mp3" loop />

      {/* FLOATING DOCK (CLEAN VERSION) */}
      <div className="fixed bottom-5 sm:bottom-8 right-4 sm:right-8 z-50 flex flex-col gap-3">

        {/* Music */}
        <button
          onClick={toggleMusic}
          className="w-11 h-11 bg-white border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-black hover:text-white transition"
          aria-label={playing ? "Pause background music" : "Play background music"}
        >
          {playing ? <Pause size={16} /> : <Music size={16} />}
        </button>

      </div>
    </>
  );
}
