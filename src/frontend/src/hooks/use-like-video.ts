import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { Video } from "../types";

type ActorWithLike = {
  likeVideo: (id: bigint) => Promise<void>;
};

export function useLikeVideo() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: async (videoId: number) => {
      if (!actor) return;
      const a = actor as unknown as ActorWithLike;
      await a.likeVideo(BigInt(videoId));
    },
    onMutate: async (videoId) => {
      await queryClient.cancelQueries({ queryKey: ["videos"] });
      await queryClient.cancelQueries({ queryKey: ["video", videoId] });

      const prevVideos = queryClient.getQueryData<Video[]>(["videos"]);
      const prevVideo = queryClient.getQueryData<Video>(["video", videoId]);

      queryClient.setQueryData<Video[]>(
        ["videos"],
        (old) =>
          old?.map((v) =>
            v.id === videoId ? { ...v, likeCount: v.likeCount + 1 } : v,
          ) ?? [],
      );

      queryClient.setQueryData<Video>(["video", videoId], (old) =>
        old ? { ...old, likeCount: old.likeCount + 1 } : old,
      );

      return { prevVideos, prevVideo };
    },
    onError: (_err, videoId, context) => {
      const ctx = context as
        | { prevVideos?: Video[]; prevVideo?: Video }
        | undefined;
      if (ctx?.prevVideos !== undefined) {
        queryClient.setQueryData(["videos"], ctx.prevVideos);
      }
      if (ctx?.prevVideo !== undefined) {
        queryClient.setQueryData(["video", videoId], ctx.prevVideo);
      }
    },
    onSettled: (_data, _err, videoId) => {
      queryClient.invalidateQueries({ queryKey: ["videos"] });
      queryClient.invalidateQueries({ queryKey: ["video", videoId] });
    },
  });
}
