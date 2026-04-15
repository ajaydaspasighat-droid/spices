export interface Video {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  creatorName: string;
  creatorAvatar: string;
  likeCount: number;
  duration: number;
}

export interface VideosPage {
  videos: Video[];
  total: number;
  nextOffset: number | undefined;
}
