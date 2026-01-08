
export interface UserProfile {
  name: string;
  handle: string;
  bio: string;
  avatar: string;
  stats: {
    videos: string;
    followers: string;
    following: string;
  };
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  views: string;
  author: string;
  authorAvatar: string;
  isNew?: boolean;
}

export interface GeneratedVideo {
  uri: string;
  prompt: string;
}

export enum AppTab {
  HOME = 'home',
  DISCOVER = 'discover',
  CREATE = 'create',
  LIKES = 'likes',
  PROFILE = 'profile'
}
