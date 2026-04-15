module {
  public type VideoId = Nat;

  public type Video = {
    id : VideoId;
    title : Text;
    description : Text;
    videoUrl : Text;
    creatorName : Text;
    creatorAvatar : Text;
    likeCount : Nat;
    duration : Nat; // seconds
  };

  public type VideosPage = {
    videos : [Video];
    total : Nat;
    nextOffset : ?Nat;
  };
};
