export type Lang = 'pt' | 'en';

export interface Bilingual {
  pt: string;
  en: string;
}

export type TalkType = 'keynote' | 'workshop' | 'talk';
export type BreakType = 'break';
export type SlotType = TalkType | BreakType;

export interface SocialLinks {
  linkedin: string;
  github: string;
  twitter: string;
}

export interface ResourceLink {
  label: string;
  url: string;
}

export interface SpeakerTalk {
  title: Bilingual;
  description: Bilingual;
  type: TalkType;
  time: string;
  room: string;
}

export interface SpeakerResources {
  slides: string;
  video: string;
  links: ResourceLink[];
}

export interface Speaker {
  id: string;
  name: string;
  title: Bilingual;
  company: string;
  day: 1 | 2 | 3;
  photo: string;
  social: SocialLinks;
  bio: Bilingual;
  talk: SpeakerTalk;
  resources: SpeakerResources;
}

export interface ScheduleSlot {
  time: string;
  title: Bilingual;
  type: SlotType;
  room: string;
  speakerId: string | null;
  speakerIds?: string[];
}

export interface Resource {
  speakerId: string;
  day: 1 | 2 | 3;
  title: Bilingual;
  slides: string;
  video: string;
  links: ResourceLink[];
}

export interface ConferenceInfo {
  name: string;
  edition: Bilingual;
  dates: Bilingual;
  location: string;
  targetDate: string;
  inscriptionUrl: string;
}

export interface I18n {
  nav: Record<string, Bilingual>;
  hero: Record<string, Bilingual>;
  countdown: Record<string, Bilingual>;
  days_section: Record<string, Bilingual>;
  speakers_section: Record<string, Bilingual>;
  cta_band: Record<string, Bilingual>;
  schedule_page: Record<string, Bilingual>;
  speakers_page: Record<string, Bilingual>;
  resources_page: Record<string, Bilingual>;
  speaker_detail: Record<string, Bilingual>;
  footer: Record<string, Bilingual>;
  badges: Record<string, Bilingual>;
}

export interface ConferenceData {
  conference: ConferenceInfo;
  i18n: I18n;
  speakers: Speaker[];
  schedule: {
    day1: ScheduleSlot[];
    day2: ScheduleSlot[];
    day3: ScheduleSlot[];
  };
  resources: Resource[];
}
