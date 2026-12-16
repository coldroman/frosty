import React from 'react';
import { IconProps, SocialIcons } from '../components/Icons';

export type Language = 'en' | 'ru';

export interface TranslationStrings {
  name: string;
  bio: string;
  showMore: string;
  showLess: string;
  copiedBadge: string;
  soonBadge: string;
  discordOpenAria: string;
  themeDarkAria: string;
  themeLightAria: string;
  telegramDirect: string;
  telegramChannel: string;
  rightsReserved: string;
}

export interface SocialLink {
  id: string;
  name: string;
  subtitle: Record<Language, string>;
  url: string;
  channelUrl?: string;
  copyText?: string;
  icon: (props: IconProps) => React.ReactElement;
  glowColor: string;
  bgStyle: React.CSSProperties;
}

export const DEFAULT_VISIBLE_COUNT = 4;

export const PROFILE_CONFIG: {
  handle: string;
  avatarUrl: string;
  initials: string;
  translations: Record<Language, TranslationStrings>;
} = {
  handle: '@coldroman',
  avatarUrl: 'https://github.com/coldroman.png',
  initials: 'C',
  translations: {
    en: {
      name: 'cold | 寒',
      bio: 'Frontend developer & graphic designer. All my links and socials in one frosty place.',
      showMore: 'Show more',
      showLess: 'Show less',
      copiedBadge: 'Copied',
      soonBadge: 'Soon',
      discordOpenAria: 'Open Discord in new tab',
      themeDarkAria: 'Switch to dark theme',
      themeLightAria: 'Switch to light theme',
      telegramDirect: 'Direct message',
      telegramChannel: 'Telegram channel',
      rightsReserved: 'All rights reserved.',
    },
    ru: {
      name: 'cold | 寒',
      bio: 'Фронтенд-разработчик и графический дизайнер. Все мои ссылки и соцсети — в одном месте.',
      showMore: 'Показать ещё',
      showLess: 'Свернуть',
      copiedBadge: 'Скопировано',
      soonBadge: 'Скоро',
      discordOpenAria: 'Открыть Discord в новой вкладке',
      themeDarkAria: 'Включить тёмную тему',
      themeLightAria: 'Включить светлую тему',
      telegramDirect: 'Открыть диалог',
      telegramChannel: 'Открыть канал',
      rightsReserved: 'Все права защищены.',
    },
  },
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'telegram',
    name: 'Telegram',
    subtitle: {
      en: 'DMs & personal channel',
      ru: 'Личные сообщения и канал',
    },
    url: 'https://web.telegram.org//#@coldroman',
    channelUrl: 'https://t.me/s/coldroman',
    icon: SocialIcons.telegram,
    glowColor: 'rgba(38, 165, 228, 0.42)',
    bgStyle: { backgroundColor: '#26A5E4' },
  },
  {
    id: 'instagram',
    name: 'Instagram',
    subtitle: {
      en: 'Photos & daily moments',
      ru: 'Фото и моменты из жизни',
    },
    url: 'https://instagram.com/doriansoul',
    icon: SocialIcons.instagram,
    glowColor: 'rgba(214, 36, 159, 0.38)',
    bgStyle: {
      background:
        'radial-gradient(circle at 12% 130%, #fdf497 0%, #fdf497 6%, #fd5949 38%, #d6249f 66%, #285AEB 100%)',
    },
  },
  {
    id: 'threads',
    name: 'Threads',
    subtitle: {
      en: 'Thoughts & updates',
      ru: 'Мысли и обновления',
    },
    url: 'https://threads.net/@doriansoul',
    icon: SocialIcons.threads,
    glowColor: 'rgba(15, 23, 42, 0.35)',
    bgStyle: { backgroundColor: '#0A0A0A' },
  },
  {
    id: 'spotify',
    name: 'Spotify',
    subtitle: {
      en: 'Music & playlists',
      ru: 'Музыка и плейлисты',
    },
    url: 'https://open.spotify.com/user/a8pnuqq51fd8ogl5g306iey62?si=JtlZEXHLQtuVoRpj45c9eQ&utm_source=copy-link',
    icon: SocialIcons.spotify,
    glowColor: 'rgba(29, 185, 84, 0.4)',
    bgStyle: { backgroundColor: '#1DB954' },
  },
  {
    id: 'steam',
    name: 'Steam',
    subtitle: {
      en: 'Games & achievements',
      ru: 'Игры и достижения',
    },
    url: 'https://steamcommunity.com/id/coldroman',
    icon: SocialIcons.steam,
    glowColor: 'rgba(42, 71, 94, 0.45)',
    bgStyle: {
      background: 'linear-gradient(135deg, #171a21 0%, #1b2838 50%, #2a475e 100%)',
    },
  },
  {
    id: 'discord',
    name: 'Discord',
    subtitle: {
      en: 'Chat & gaming',
      ru: 'Общение и игры',
    },
    copyText: '@coldroman',
    url: 'https://discord.com',
    icon: SocialIcons.discord,
    glowColor: 'rgba(88, 101, 242, 0.42)',
    bgStyle: { backgroundColor: '#5865F2' },
  },
  {
    id: 'shikimori',
    name: 'Shikimori',
    subtitle: {
      en: 'Anime & favorites',
      ru: 'Аниме и избранное',
    },
    url: 'https://shikimori.io/coldroman',
    icon: SocialIcons.shikimori,
    glowColor: 'rgba(52, 52, 52, 0.38)',
    bgStyle: { backgroundColor: '#343434' },
  },
  {
    id: 'github',
    name: 'GitHub',
    subtitle: {
      en: 'Code & projects',
      ru: 'Код и проекты',
    },
    url: 'https://github.com/coldroman',
    icon: SocialIcons.github,
    glowColor: 'rgba(36, 41, 47, 0.4)',
    bgStyle: { backgroundColor: '#24292F' },
  },
];
