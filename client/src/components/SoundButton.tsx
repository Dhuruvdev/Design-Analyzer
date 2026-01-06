import { Volume2, VolumeX } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface SoundButtonProps {
  color?: string;
  musicUrl?: string;
}

export function SoundButton({ color = "#FCD34D", musicUrl }: SoundButtonProps) {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const url = musicUrl || "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
    audioRef.current = new Audio(url);
    audioRef.current.loop = true;
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [musicUrl]);

  const toggleSound = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.play().catch(console.error);
    } else {
      audioRef.current.pause();
    }
    setIsMuted(!isMuted);
  };

  return (
    <button
      onClick={toggleSound}
      style={{ color: color }}
      className="fixed top-8 left-8 z-20 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors shadow-xl"
    >
      {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
    </button>
  );
}
