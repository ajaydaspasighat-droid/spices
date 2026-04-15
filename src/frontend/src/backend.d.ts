import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type VideoId = bigint;
export interface Video {
    id: VideoId;
    creatorAvatar: string;
    title: string;
    duration: bigint;
    likeCount: bigint;
    description: string;
    creatorName: string;
    videoUrl: string;
}
export interface VideosPage {
    total: bigint;
    nextOffset?: bigint;
    videos: Array<Video>;
}
export interface backendInterface {
    getVideo(id: VideoId): Promise<Video | null>;
    getVideos(offset: bigint, limit: bigint): Promise<VideosPage>;
    likeVideo(id: VideoId): Promise<boolean>;
}
