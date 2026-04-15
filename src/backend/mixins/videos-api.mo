import Types "../types/videos";
import VideoLib "../lib/videos";
import List "mo:core/List";

mixin (videos : List.List<Types.Video>) {
  public query func getVideos(offset : Nat, limit : Nat) : async Types.VideosPage {
    VideoLib.getVideos(videos, offset, limit);
  };

  public query func getVideo(id : Types.VideoId) : async ?Types.Video {
    VideoLib.getVideo(videos, id);
  };

  public func likeVideo(id : Types.VideoId) : async Bool {
    VideoLib.likeVideo(videos, id);
  };
};
