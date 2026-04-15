import { Volume2, VolumeX } from "lucide-react";

interface VideoControlsProps {
  isMuted: boolean;
  onToggleMute: () => void;
}

export function VideoControls({ isMuted, onToggleMute }: VideoControlsProps) {
  return (
    <button
      data-ocid="volume.toggle"
      onClick={onToggleMute}
      aria-label={isMuted ? "Unmute" : "Mute"}
      type="button"
      className="tap-target fixed top-4 right-4 z-50 flex items-center justify-center w-11 h-11 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 text-white transition-smooth hover:bg-black/60 active:scale-95"
    >
      {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
    </button>
  );
}
