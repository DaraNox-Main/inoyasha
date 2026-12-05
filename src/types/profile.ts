export type SectionId = 'home' | 'about' | 'music' | 'projects' | 'gallery' | 'contact';

export type IconKey = 'sp' | 'yt' | 'fb' | 'sc' | 'am' | 'ml' | 'us' | 'gr' | 'fr' | 'ig' | 'tt' | 'gl';

export type ThemeMode = 'auto' | 'light' | 'dark';

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  color: string;
  icon: IconKey;
  subtitle: string;
}

export interface HomePill {
  id: string;
  label: string;
  target: SectionId;
  icon: IconKey;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  description: string;
  url?: string;
  urlLabel?: string;
}

export interface SubProjectBullet {
  id: string;
  lead: string;
  text: string;
}

export interface SubProjectItem {
  id: string;
  title: string;
  tag?: string;
  defaultOpen?: boolean;
  paragraphs: string[];
  bullets: SubProjectBullet[];
  noteTag?: string;
  noteText?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  url?: string;
  urlLabel?: string;
  chips: string[];
  subProjects: SubProjectItem[];
}

export type SlotSize = 'normal' | 'big' | 'h' | 'p';

export interface GallerySlot {
  id: string;
  size: SlotSize;
  imageUrl?: string;
  caption?: string;
}

export interface GalleryCase {
  id: string;
  title: string;
  layout: 'shelf' | 'bento';
  slots: GallerySlot[];
}

export interface GalleryGroup {
  id: string;
  title: string;
  cases: GalleryCase[];
}

export interface GalleryMediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  caption?: string;
}

export interface GalleryExhibit {
  id: string;
  title: string;
  description: string;
  media: GalleryMediaItem[];
}

export interface ArtistProfileData {
  theme: ThemeMode;
  brand: {
    stamp: string;
    subtitle: string;
    footer: string;
  };
  home: {
    artworkUrl: string;
    artworkAlt: string;
    fullName: string;
    stageName: string;
    tagline: string;
    pills: HomePill[];
  };
  about: {
    heading: string;
    chips: string[];
    introPrefix: string;
    introHighlight1: string;
    introMiddle: string;
    introHighlight2: string;
    introSuffix: string;
    timeline: TimelineItem[];
    whyHeading: string;
    whyBody: string;
    hobbiesLabel: string;
    hobbies: string[];
    quote: string;
    closing: string;
  };
  music: {
    title: string;
    subtitle: string;
    artworkAlt: string;
  };
  socialLinks: SocialLink[];
  projects: {
    heading: string;
    items: ProjectItem[];
  };
  gallery: {
    heading: string;
    intro: string;
    exhibits: GalleryExhibit[];
    groups: GalleryGroup[];
  };
  contact: {
    heading: string;
    intro: string;
    links: SocialLink[];
  };
}
