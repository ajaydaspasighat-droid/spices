import Types "types/videos";
import VideoLib "lib/videos";
import VideosMixin "mixins/videos-api";
import List "mo:core/List";

actor {
  let videos : List.List<Types.Video> = VideoLib.init();

  include VideosMixin(videos);
};
