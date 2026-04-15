import Types "../types/videos";
import List "mo:core/List";

module {
  public type VideoList = List.List<Types.Video>;

  public func init() : VideoList {
    let videos = List.empty<Types.Video>();
    let samples : [Types.Video] = [
      {
        id = 0;
        title = "Ocean Waves at Sunset";
        description = "Relaxing ocean waves crashing on a sandy beach during a golden sunset.";
        videoUrl = "https://videos.pexels.com/video-files/1448735/1448735-uhd_1440_2560_25fps.mp4";
        creatorName = "Taryn Elliott";
        creatorAvatar = "https://images.pexels.com/users/avatars/2927606/taryn-elliott-174.jpeg";
        likeCount = 42300;
        duration = 30;
      },
      {
        id = 1;
        title = "Mountain Hike Trail";
        description = "Beautiful mountain trail with lush green forests and clear skies.";
        videoUrl = "https://videos.pexels.com/video-files/1573434/1573434-uhd_2560_1440_30fps.mp4";
        creatorName = "Pressmaster";
        creatorAvatar = "https://images.pexels.com/users/avatars/5349/pressmaster-768.jpeg";
        likeCount = 18750;
        duration = 20;
      },
      {
        id = 2;
        title = "City Lights at Night";
        description = "A stunning timelapse of a busy city skyline glowing with colorful lights.";
        videoUrl = "https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4";
        creatorName = "Pixabay";
        creatorAvatar = "https://images.pexels.com/users/avatars/1/pixabay-96.jpeg";
        likeCount = 35100;
        duration = 25;
      },
      {
        id = 3;
        title = "Coffee Morning Ritual";
        description = "Slow-motion pour of fresh espresso into a warm cup on a cozy morning.";
        videoUrl = "https://videos.pexels.com/video-files/5739049/5739049-hd_1080_1920_25fps.mp4";
        creatorName = "Anna Tarazevich";
        creatorAvatar = "https://images.pexels.com/users/avatars/3824822/anna-tarazevich-948.jpeg";
        likeCount = 12400;
        duration = 18;
      },
      {
        id = 4;
        title = "Forest Rain in 4K";
        description = "Peaceful rainfall through a dense green forest canopy with ambient sounds.";
        videoUrl = "https://videos.pexels.com/video-files/4870312/4870312-uhd_2560_1440_25fps.mp4";
        creatorName = "Ruvim Miksanskiy";
        creatorAvatar = "https://images.pexels.com/users/avatars/5947765/ruvim-miksanskiy-388.jpeg";
        likeCount = 27800;
        duration = 45;
      },
      {
        id = 5;
        title = "Skateboarding Downtown";
        description = "Skilled skateboarder performing tricks through an urban downtown plaza.";
        videoUrl = "https://videos.pexels.com/video-files/4577914/4577914-hd_1080_1920_30fps.mp4";
        creatorName = "Ron Lach";
        creatorAvatar = "https://images.pexels.com/users/avatars/3249984/ron-lach-461.jpeg";
        likeCount = 49500;
        duration = 22;
      },
      {
        id = 6;
        title = "Cooking Pasta from Scratch";
        description = "Chef demonstrates hand-rolling fresh pasta dough with flour and eggs.";
        videoUrl = "https://videos.pexels.com/video-files/3296982/3296982-uhd_2560_1440_30fps.mp4";
        creatorName = "Cottonbro Studio";
        creatorAvatar = "https://images.pexels.com/users/avatars/1437723/cottonbro-studio-64.jpeg";
        likeCount = 8900;
        duration = 60;
      },
      {
        id = 7;
        title = "Aerial Desert Dunes";
        description = "Drone footage gliding over vast golden sand dunes in the Sahara Desert.";
        videoUrl = "https://videos.pexels.com/video-files/1851190/1851190-uhd_2560_1440_25fps.mp4";
        creatorName = "Taryn Elliott";
        creatorAvatar = "https://images.pexels.com/users/avatars/2927606/taryn-elliott-174.jpeg";
        likeCount = 31600;
        duration = 35;
      },
      {
        id = 8;
        title = "Northern Lights Display";
        description = "Mesmerizing aurora borealis dancing across an Arctic night sky.";
        videoUrl = "https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4";
        creatorName = "Mikhail Nilov";
        creatorAvatar = "https://images.pexels.com/users/avatars/2913248/mikhail-nilov-1024.jpeg";
        likeCount = 44200;
        duration = 40;
      },
      {
        id = 9;
        title = "Street Food Market";
        description = "Vibrant street food vendors in an Asian night market with sizzling woks.";
        videoUrl = "https://videos.pexels.com/video-files/6271347/6271347-hd_1080_1920_30fps.mp4";
        creatorName = "Nataliya Vaitkevich";
        creatorAvatar = "https://images.pexels.com/users/avatars/3835352/nataliya-vaitkevich-368.jpeg";
        likeCount = 22100;
        duration = 28;
      },
    ];
    for (v in samples.vals()) {
      videos.add(v);
    };
    videos;
  };

  public func getVideos(
    videos : VideoList,
    offset : Nat,
    limit : Nat,
  ) : Types.VideosPage {
    let total = videos.size();
    let safeOffset = if (offset > total) total else offset;
    let safeLimit = if (limit == 0) 10 else limit;
    let toExclusive : Int = safeOffset + safeLimit;
    let slice = videos.sliceToArray(safeOffset, toExclusive);
    let nextOffset : ?Nat = if (safeOffset + safeLimit < total) ?(safeOffset + safeLimit) else null;
    { videos = slice; total; nextOffset };
  };

  public func getVideo(videos : VideoList, id : Types.VideoId) : ?Types.Video {
    videos.find(func(v) { v.id == id });
  };

  public func likeVideo(videos : VideoList, id : Types.VideoId) : Bool {
    var found = false;
    videos.mapInPlace(
      func(v) {
        if (v.id == id) {
          found := true;
          { v with likeCount = v.likeCount + 1 };
        } else {
          v;
        };
      }
    );
    found;
  };
};
