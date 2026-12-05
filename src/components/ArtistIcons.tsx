import React from 'react';
import { IconKey } from '../types/profile';

interface ArtistIconProps {
  name: IconKey;
  className?: string;
}

export const ICON_OPTIONS: { value: IconKey; label: string }[] = [
  { value: 'sp', label: 'Spotify' },
  { value: 'yt', label: 'YouTube' },
  { value: 'fb', label: 'Facebook' },
  { value: 'sc', label: 'SoundCloud' },
  { value: 'am', label: 'Apple Music / Music' },
  { value: 'ml', label: 'Email' },
  { value: 'us', label: 'About / Profile' },
  { value: 'gr', label: 'Projects / Grid' },
  { value: 'fr', label: 'Gallery / Photo' },
  { value: 'ig', label: 'Instagram' },
  { value: 'tt', label: 'TikTok' },
  { value: 'gl', label: 'Website' },
];

export const ArtistIcon: React.FC<ArtistIconProps> = ({ name, className = 'w-[22px] h-[22px]' }) => {
  const baseProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (name) {
    case 'sp':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M7 9.5c3.5-1 7-.7 10 1M7.8 12.6c3-.8 5.8-.5 8.4.9M8.6 15.4c2.4-.6 4.5-.3 6.5.8" />
        </svg>
      );
    case 'yt':
      return (
        <svg {...baseProps}>
          <rect x="3" y="6" width="18" height="12" rx="3.5" />
          <path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'fb':
      return (
        <svg {...baseProps}>
          <path
            d="M14 8.5h2V5.5h-2.4C11.2 5.5 10 7 10 9v1.5H8v3h2V19h3v-5.5h2.3l.4-3H13V9.3c0-.5.3-.8 1-.8z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case 'sc':
      return (
        <svg {...baseProps}>
          <path d="M3 15v2M5.8 13v4M8.6 11.5V17M11.4 9.5V17h7.1a3 3 0 0 0 .3-6 5.3 5.3 0 0 0-7.4-1.5" />
        </svg>
      );
    case 'am':
      return (
        <svg {...baseProps}>
          <path d="M9 17.5v-11l10-2v11" />
          <circle cx="7" cy="17.5" r="2.2" />
          <circle cx="17" cy="15.5" r="2.2" />
        </svg>
      );
    case 'ml':
      return (
        <svg {...baseProps}>
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
          <path d="m4 8 8 5.5L20 8" />
        </svg>
      );
    case 'us':
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="8.5" r="3.5" />
          <path d="M5 19.5c1-3.6 4-5 7-5s6 1.4 7 5" />
        </svg>
      );
    case 'gr':
      return (
        <svg {...baseProps}>
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'fr':
      return (
        <svg {...baseProps}>
          <rect x="3.5" y="5" width="17" height="14" rx="1.5" />
          <path d="m4 17 5-5 4 4 3-3 4 4" />
        </svg>
      );
    case 'ig':
      return (
        <svg {...baseProps}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tt':
      return (
        <svg {...baseProps}>
          <path d="M14 4v10.5a3.5 3.5 0 1 1-2.5-3.35V8a6.5 6.5 0 1 0 5.5 6.4V9.2a7 7 0 0 0 3.5 1V7.2A4.5 4.5 0 0 1 17 4h-3z" />
        </svg>
      );
    case 'gl':
    default:
      return (
        <svg {...baseProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
        </svg>
      );
  }
};
