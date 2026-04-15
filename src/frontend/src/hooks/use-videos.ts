import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Video } from "../types";

type ActorWithMethods = {
  getVideos: (
    offset: bigint,
    limit: bigint,
  ) => Promise<{
    videos: RawVideo[];
    total: bigint;
    nextOffset: [bigint] | [];
  }>;
  getVideo: (id: bigint) => Promise<RawVideo | null>;
};

type RawVideo = {
  id: bigint;
  title: string;
  description: string;
  videoUrl: string;
  creatorName: string;
  creatorAvatar: string;
  likeCount: bigint;
  duration: bigint;
};

function mapVideo(v: RawVideo): Video {
  return {
    id: Number(v.id),
    title: v.title,
    description: v.description,
    videoUrl: v.videoUrl,
    creatorName: v.creatorName,
    creatorAvatar: v.creatorAvatar,
    likeCount: Number(v.likeCount),
    duration: Number(v.duration),
  };
}

/** Fetch a specific page of videos by offset */
export function useVideoPage(offset: number, enabled = true) {
  const { actor, isFetching } = useActor(createActor);

  // Actor settled (not fetching) but still null → backend unavailable, signal empty immediately
  const actorUnavailable = !isFetching && !actor;

  return useQuery<{ videos: Video[]; hasMore: boolean }>({
    queryKey: ["videos", offset],
    queryFn: async () => {
      // No actor after initialization settled → return empty so caller falls back to samples
      if (!actor) return { videos: [], hasMore: false };
      try {
        const a = actor as unknown as ActorWithMethods;
        const result = await a.getVideos(BigInt(offset), BigInt(10));
        const videos = result.videos.map(mapVideo);
        return { videos, hasMore: videos.length >= 10 };
      } catch {
        // Backend call failed → return empty so caller falls back to samples
        return { videos: [], hasMore: false };
      }
    },
    // Run when: actor is ready, OR actor init settled with no actor (so we get empty result immediately)
    enabled: enabled && !isFetching && (!!actor || actorUnavailable),
    retry: false,
  });
}

export function useVideos() {
  const { actor, isFetching } = useActor(createActor);
  const actorUnavailable = !isFetching && !actor;

  return useQuery<Video[]>({
    queryKey: ["videos"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        const a = actor as unknown as ActorWithMethods;
        const result = await a.getVideos(BigInt(0), BigInt(10));
        return result.videos.map(mapVideo);
      } catch {
        return [];
      }
    },
    enabled: !isFetching && (!!actor || actorUnavailable),
    retry: false,
  });
}

export function useVideo(id: number) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Video | null>({
    queryKey: ["video", id],
    queryFn: async () => {
      if (!actor) return null;
      try {
        const a = actor as unknown as ActorWithMethods;
        const result = await a.getVideo(BigInt(id));
        if (!result) return null;
        return mapVideo(result);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && id >= 0,
    retry: false,
  });
}
