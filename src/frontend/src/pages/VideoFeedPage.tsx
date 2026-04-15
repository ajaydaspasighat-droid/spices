import { useCallback, useEffect, useRef, useState } from "react";
import { VideoControls } from "../components/VideoControls";
import { VideoItem } from "../components/VideoItem";
import { useVideoPage } from "../hooks/use-videos";
import type { Video } from "../types";

const PAGE_SIZE = 10;
const PREFETCH_THRESHOLD = 3;

const SAMPLE_VIDEOS: Video[] = [
  {
    id: -1,
    title: "Chasing the Endless Summer 🌊",
    description: "Caught the perfect wave in Maui! #surf #hawaii #aloha",
    videoUrl:
      "https://videos.pexels.com/video-files/1409899/1409899-uhd_2560_1440_25fps.mp4",
    creatorName: "Ocean_Dreamer",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=OceanDreamer",
    likeCount: 24700,
    duration: 15,
  },
  {
    id: -2,
    title: "Golden Hour in Santorini ✨",
    description: "Sunset views that hit different. #travel #greece #sunset",
    videoUrl:
      "https://videos.pexels.com/video-files/2278095/2278095-uhd_2560_1440_30fps.mp4",
    creatorName: "WanderlustVibes",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=WanderlustVibes",
    likeCount: 58300,
    duration: 12,
  },
  {
    id: -3,
    title: "City Lights Never Sleep 🏙️",
    description: "Tokyo nights are unreal. #tokyo #japan #nightlife",
    videoUrl:
      "https://videos.pexels.com/video-files/3255208/3255208-uhd_2560_1440_30fps.mp4",
    creatorName: "UrbanExplorer",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=UrbanExplorer",
    likeCount: 41200,
    duration: 18,
  },
  {
    id: -4,
    title: "Wild Mountain Trails 🏔️",
    description:
      "Nothing beats fresh air at altitude. #hiking #nature #adventure",
    videoUrl:
      "https://videos.pexels.com/video-files/856487/856487-uhd_2560_1440_24fps.mp4",
    creatorName: "PeakSeeker",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PeakSeeker",
    likeCount: 19800,
    duration: 20,
  },
  {
    id: -5,
    title: "Dance Floor Energy 🔥",
    description: "When the beat drops just right. #dance #music #vibes",
    videoUrl:
      "https://videos.pexels.com/video-files/4763824/4763824-uhd_3840_2160_25fps.mp4",
    creatorName: "RhythmKing",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RhythmKing",
    likeCount: 103500,
    duration: 14,
  },
  {
    id: -6,
    title: "Cherry Blossoms in Full Bloom 🌸",
    description:
      "Spring in Kyoto is absolutely magical. #japan #sakura #spring",
    videoUrl:
      "https://videos.pexels.com/video-files/3571264/3571264-hd_1080_1920_25fps.mp4",
    creatorName: "BloomCatcher",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=BloomCatcher",
    likeCount: 76400,
    duration: 16,
  },
  {
    id: -7,
    title: "Fresh Ramen from Scratch 🍜",
    description:
      "72-hour broth, handmade noodles. Worth every minute. #ramen #cooking #foodie",
    videoUrl:
      "https://videos.pexels.com/video-files/3297924/3297924-hd_1080_1920_25fps.mp4",
    creatorName: "ChefNoodles",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=ChefNoodles",
    likeCount: 89200,
    duration: 30,
  },
  {
    id: -8,
    title: "Surfing Massive Barrels 🏄",
    description:
      "Pipeline on a perfect swell. All heart, no fear. #surf #pipeline #ocean",
    videoUrl:
      "https://videos.pexels.com/video-files/1918465/1918465-hd_1080_1920_24fps.mp4",
    creatorName: "BarrelChaser",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=BarrelChaser",
    likeCount: 134800,
    duration: 22,
  },
  {
    id: -9,
    title: "Baby Elephant's First Rain 🐘",
    description:
      "She discovered puddles today and we're all crying. #animals #elephant #cute",
    videoUrl:
      "https://videos.pexels.com/video-files/3664391/3664391-hd_1080_1920_25fps.mp4",
    creatorName: "WildheartKenya",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=WildheartKenya",
    likeCount: 211600,
    duration: 18,
  },
  {
    id: -10,
    title: "Northern Lights Over Lapland 🌌",
    description:
      "Three nights camping for this moment. Totally worth it. #aurora #finland #sky",
    videoUrl:
      "https://videos.pexels.com/video-files/3066538/3066538-hd_1080_1920_24fps.mp4",
    creatorName: "ArcticLens",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ArcticLens",
    likeCount: 98700,
    duration: 25,
  },
  {
    id: -11,
    title: "Street Basketball NYC 🏀",
    description:
      "West 4th courts never disappoint. #basketball #nyc #streetball",
    videoUrl:
      "https://videos.pexels.com/video-files/5019718/5019718-hd_1080_1920_25fps.mp4",
    creatorName: "CourtKingz",
    creatorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CourtKingz",
    likeCount: 47300,
    duration: 20,
  },
  {
    id: -12,
    title: "Underwater Coral Paradise 🐠",
    description:
      "Great Barrier Reef still takes your breath away. #ocean #diving #coral",
    videoUrl:
      "https://videos.pexels.com/video-files/1826965/1826965-hd_1080_1920_25fps.mp4",
    creatorName: "DeepDiveAus",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=DeepDiveAus",
    likeCount: 63500,
    duration: 28,
  },
  {
    id: -13,
    title: "Homemade Croissants 🥐",
    description:
      "96 layers of laminated dough. Patience is the secret ingredient. #baking #croissant #pastry",
    videoUrl:
      "https://videos.pexels.com/video-files/4252138/4252138-hd_1080_1920_25fps.mp4",
    creatorName: "BoulangerieBee",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=BoulangerieBee",
    likeCount: 55100,
    duration: 35,
  },
  {
    id: -14,
    title: "Sneaker Customization Art 👟",
    description:
      "Turned a plain white pair into a masterpiece. #sneakers #art #customkicks",
    videoUrl:
      "https://videos.pexels.com/video-files/6896060/6896060-hd_1080_1920_25fps.mp4",
    creatorName: "SolePainter",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=SolePainter",
    likeCount: 38900,
    duration: 40,
  },
  {
    id: -15,
    title: "Monsoon Magic in Mumbai 🌧️",
    description:
      "First rain of the season hits different on Marine Drive. #mumbai #monsoon #india",
    videoUrl:
      "https://videos.pexels.com/video-files/3768010/3768010-hd_1080_1920_25fps.mp4",
    creatorName: "MumbaiMoments",
    creatorAvatar:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=MumbaiMoments",
    likeCount: 29600,
    duration: 17,
  },
];

function VideoSkeleton() {
  return (
    <div className="snap-slide w-screen h-[100dvh] flex-shrink-0 bg-black relative overflow-hidden">
      {/* Dark video frame base */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />

      {/* Animated shimmer sweep */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
          style={{ animation: "shimmerSweep 1.8s ease-in-out infinite" }}
        />
      </div>

      {/* Bottom content area gradient */}
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

      {/* Creator info skeleton — bottom left */}
      <div className="absolute bottom-20 left-4 right-20 space-y-2.5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full skeleton-pulse flex-shrink-0" />
          <div className="h-3 w-28 rounded-full skeleton-pulse" />
        </div>
        <div className="h-2.5 w-52 rounded-full skeleton-pulse" />
        <div className="h-2.5 w-40 rounded-full skeleton-pulse" />
      </div>

      {/* Title skeleton */}
      <div className="absolute bottom-[5.5rem] left-4 right-20">
        <div className="h-4 w-44 rounded-full skeleton-pulse" />
      </div>

      {/* Action buttons skeleton — bottom right */}
      <div className="absolute bottom-20 right-3 flex flex-col gap-5 items-center">
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-11 h-11 rounded-full skeleton-pulse" />
          <div className="h-2 w-8 rounded-full skeleton-pulse" />
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-11 h-11 rounded-full skeleton-pulse" />
          <div className="h-2 w-8 rounded-full skeleton-pulse" />
        </div>
      </div>

      {/* Progress bar skeleton */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] skeleton-pulse opacity-40" />
    </div>
  );
}

function LoadingDots() {
  return (
    <div
      data-ocid="feed.loading_state"
      className="snap-slide w-screen h-[100dvh] flex-shrink-0 bg-black flex items-center justify-center"
    >
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-accent/70"
            style={{
              animation: `loadingDot 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function VideoFeedPage() {
  const [offset, setOffset] = useState(0);
  const [allVideos, setAllVideos] = useState<Video[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [usingSamples, setUsingSamples] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const observersRef = useRef<Map<number, IntersectionObserver>>(new Map());
  const fetchedOffsets = useRef<Set<number>>(new Set());

  const { data: pageData, isLoading, isError } = useVideoPage(offset, hasMore);

  // Accumulate pages as they arrive
  useEffect(() => {
    // If backend errored on first page, fall back to samples immediately
    if (isError && offset === 0 && allVideos.length === 0) {
      setUsingSamples(true);
      setAllVideos(SAMPLE_VIDEOS);
      setHasMore(false);
      return;
    }

    if (!pageData) return;
    if (fetchedOffsets.current.has(offset)) return;
    fetchedOffsets.current.add(offset);

    if (pageData.videos.length === 0 && offset === 0) {
      setUsingSamples(true);
      setAllVideos(SAMPLE_VIDEOS);
      setHasMore(false);
      return;
    }

    setAllVideos((prev) => {
      const existingIds = new Set(prev.map((v) => v.id));
      const newVideos = pageData.videos.filter((v) => !existingIds.has(v.id));
      return [...prev, ...newVideos];
    });

    if (!pageData.hasMore) {
      setHasMore(false);
    }
  }, [pageData, offset, isError, allVideos.length]);

  const videos = usingSamples ? SAMPLE_VIDEOS : allVideos;
  const initialLoading = isLoading && allVideos.length === 0 && !usingSamples;
  const isFetchingNext = isLoading && allVideos.length > 0;

  // Per-element ref callback — registers its own IntersectionObserver on mount
  const setItemRef = useCallback(
    (idx: number) => (el: HTMLDivElement | null) => {
      itemRefs.current[idx] = el;

      // Disconnect any existing observer for this index
      const existing = observersRef.current.get(idx);
      if (existing) {
        existing.disconnect();
        observersRef.current.delete(idx);
      }

      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            setActiveIndex(idx);
          }
        },
        { threshold: 0.6 },
      );
      obs.observe(el);
      observersRef.current.set(idx, obs);
    },
    [],
  );

  // Cleanup all observers on unmount
  useEffect(() => {
    return () => {
      for (const obs of observersRef.current.values()) {
        obs.disconnect();
      }
    };
  }, []);

  // Trigger next page when approaching the end
  useEffect(() => {
    if (!hasMore || usingSamples || isLoading) return;
    if (activeIndex >= videos.length - PREFETCH_THRESHOLD) {
      const nextOffset = offset + PAGE_SIZE;
      if (!fetchedOffsets.current.has(nextOffset)) {
        setOffset(nextOffset);
      }
    }
  }, [activeIndex, videos.length, hasMore, usingSamples, isLoading, offset]);

  // Keyboard navigation
  const scrollToIndex = useCallback((idx: number) => {
    const el = itemRefs.current[idx];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        scrollToIndex(Math.min(activeIndex + 1, videos.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        scrollToIndex(Math.max(activeIndex - 1, 0));
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, videos.length, scrollToIndex]);

  return (
    <div
      data-ocid="feed.page"
      className="dark fixed inset-0 bg-black overflow-hidden"
    >
      {/* Volume toggle — persists across all slides */}
      <VideoControls
        isMuted={isMuted}
        onToggleMute={() => setIsMuted((m) => !m)}
      />

      {/* Scroll-snap feed */}
      <div
        data-ocid="feed.list"
        className="snap-feed w-screen h-[100dvh] overflow-y-scroll"
        style={{ scrollbarWidth: "none" }}
      >
        {initialLoading ? (
          <>
            <VideoSkeleton />
            <VideoSkeleton />
          </>
        ) : (
          <>
            {videos.map((video, i) => (
              <div key={video.id} ref={setItemRef(i)}>
                <VideoItem
                  video={video}
                  isMuted={isMuted}
                  isActive={activeIndex === i}
                  index={i}
                />
              </div>
            ))}

            {/* Loading indicator when fetching next page */}
            {isFetchingNext && <LoadingDots />}
          </>
        )}
      </div>
    </div>
  );
}
