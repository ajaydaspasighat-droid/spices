import { Heart, Play, Share2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLikeVideo } from "../hooks/use-like-video";
import type { Video } from "../types";

interface VideoItemProps {
  video: Video;
  isMuted: boolean;
  isActive: boolean;
  index: number;
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

export function VideoItem({ video, isMuted, isActive, index }: VideoItemProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [liked, setLiked] = useState(false);
  const [localLikeCount, setLocalLikeCount] = useState(video.likeCount);
  const [progress, setProgress] = useState(0);
  const lastTapRef = useRef<number>(0);
  const playIconTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const heartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const likeMutation = useLikeVideo();

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isActive) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
      setProgress(0);
    }
  }, [isActive]);

  // Reset progress when video becomes active
  useEffect(() => {
    if (!isActive) {
      setProgress(0);
    }
  }, [isActive]);

  // Track video progress via timeupdate
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const handleTimeUpdate = () => {
      if (el.duration > 0) {
        setProgress((el.currentTime / el.duration) * 100);
      }
    };

    el.addEventListener("timeupdate", handleTimeUpdate);
    return () => el.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  const triggerLike = useCallback(() => {
    if (!liked) {
      setLiked(true);
      setLocalLikeCount((c) => c + 1);
      likeMutation.mutate(video.id);
    }
    setShowHeartBurst(true);
    if (heartTimerRef.current) clearTimeout(heartTimerRef.current);
    heartTimerRef.current = setTimeout(() => setShowHeartBurst(false), 700);
  }, [liked, likeMutation, video.id]);

  const handleTap = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;

    const now = Date.now();
    const delta = now - lastTapRef.current;

    if (delta < 300 && delta > 0) {
      lastTapRef.current = 0;
      triggerLike();
    } else {
      lastTapRef.current = now;
      setTimeout(() => {
        if (Date.now() - lastTapRef.current < 280) return;
        if (el.paused) {
          el.play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        } else {
          el.pause();
          setIsPlaying(false);
          setShowPlayIcon(true);
          if (playIconTimerRef.current) clearTimeout(playIconTimerRef.current);
          playIconTimerRef.current = setTimeout(
            () => setShowPlayIcon(false),
            1000,
          );
        }
      }, 280);
    }
  }, [triggerLike]);

  const handleLikeButton = useCallback(() => {
    if (!liked) {
      setLiked(true);
      setLocalLikeCount((c) => c + 1);
      likeMutation.mutate(video.id);
    }
  }, [liked, likeMutation, video.id]);

  const avatarFallback = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(video.creatorName)}`;

  return (
    <div
      data-ocid={`feed.item.${index + 1}`}
      className="snap-slide relative w-screen h-[100dvh] flex-shrink-0 overflow-hidden bg-black"
    >
      {/* Video element */}
      <video
        ref={videoRef}
        src={video.videoUrl}
        className="absolute inset-0 w-full h-full object-cover"
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
      />

      {/* Top gradient */}
      <div className="video-overlay-top absolute inset-x-0 top-0 h-32 pointer-events-none" />

      {/* Bottom gradient */}
      <div className="video-overlay absolute inset-x-0 bottom-0 h-3/4 pointer-events-none" />

      {/* Tap/click overlay */}
      <button
        type="button"
        className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent border-0"
        onClick={handleTap}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleTap();
        }}
        aria-label="Tap to play/pause, double-tap to like"
      />

      {/* Centered play icon overlay */}
      {showPlayIcon && (
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-black/40 backdrop-blur-sm animate-like-pop">
            <Play size={36} className="text-white fill-white ml-1" />
          </div>
        </div>
      )}

      {/* Heart burst animation */}
      {showHeartBurst && (
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <Heart
            size={96}
            className="text-accent fill-accent animate-like-pop drop-shadow-lg"
          />
        </div>
      )}

      {/* Bottom-left: creator info */}
      <div className="absolute bottom-20 left-4 right-20 z-30 pointer-events-none">
        <div className="flex items-center gap-2 mb-1.5">
          <img
            src={video.creatorAvatar || avatarFallback}
            alt={video.creatorName}
            className="w-10 h-10 rounded-full object-cover border-2 border-white/60 flex-shrink-0"
            onError={(e) => {
              (e.target as HTMLImageElement).src = avatarFallback;
            }}
          />
          <span className="font-bold text-white text-sm leading-tight truncate">
            @{video.creatorName}
          </span>
        </div>
        <p className="text-white/80 text-xs leading-relaxed line-clamp-2">
          {video.description}
        </p>
      </div>

      {/* Video title */}
      <div className="absolute bottom-[5.5rem] left-4 right-20 z-30 pointer-events-none">
        <p className="font-display font-bold text-white text-lg leading-tight drop-shadow-md line-clamp-1">
          {video.title}
        </p>
      </div>

      {/* Bottom-right sidebar */}
      <div className="absolute bottom-20 right-3 z-30 flex flex-col items-center gap-5">
        {/* Like button */}
        <button
          type="button"
          data-ocid={`feed.like_button.${index + 1}`}
          onClick={(e) => {
            e.stopPropagation();
            handleLikeButton();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.stopPropagation();
              handleLikeButton();
            }
          }}
          aria-label={liked ? "Liked" : "Like"}
          className="tap-target flex flex-col items-center gap-1 group"
        >
          <div
            className={`w-11 h-11 flex items-center justify-center rounded-full transition-smooth ${liked ? "scale-110" : "group-active:scale-95"}`}
          >
            <Heart
              size={28}
              className={`transition-smooth ${liked ? "text-accent fill-accent" : "text-white fill-white/20"}`}
            />
          </div>
          <span
            className={`text-xs font-semibold leading-none ${liked ? "text-accent" : "text-white"}`}
          >
            {formatCount(localLikeCount)}
          </span>
        </button>

        {/* Share button */}
        <button
          type="button"
          data-ocid={`feed.share_button.${index + 1}`}
          onClick={(e) => {
            e.stopPropagation();
            if (navigator.share) {
              navigator
                .share({ title: video.title, text: video.description })
                .catch(() => {});
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.stopPropagation();
              if (navigator.share) {
                navigator
                  .share({ title: video.title, text: video.description })
                  .catch(() => {});
              }
            }
          }}
          aria-label="Share"
          className="tap-target flex flex-col items-center gap-1 group"
        >
          <div className="w-11 h-11 flex items-center justify-center rounded-full group-active:scale-95 transition-smooth">
            <Share2 size={26} className="text-white" />
          </div>
          <span className="text-xs font-semibold leading-none text-white">
            Share
          </span>
        </button>
      </div>

      {/* Progress bar — full width, above bottom chrome */}
      <div
        data-ocid={`feed.progress_bar.${index + 1}`}
        className="absolute bottom-0 left-0 right-0 z-40 h-[3px] bg-white/20 pointer-events-none"
      >
        <div
          className="h-full video-progress-fill transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Subtle pause indicator */}
      {!isPlaying && !showPlayIcon && isActive && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div className="w-1 h-1 rounded-full bg-white/30" />
        </div>
      )}
    </div>
  );
}
