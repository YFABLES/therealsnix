import type { SocialLinkId } from "../config/profile";

type IconProps = {
  className?: string;
};

export function TipIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.4s-6.6-4.05-8.55-7.35C1.8 10.2 2.7 6.9 5.7 6.15c1.65-.42 3.3.24 4.2 1.56L12 10.2l2.1-2.49c.9-1.32 2.55-1.98 4.2-1.56 3 .75 3.9 4.05 2.25 6.9C18.6 16.35 12 20.4 12 20.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TwitchIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.3 3 3 6.4v13.1h4.4V22l2.7-2.5h3.6L20.9 13V3H4.3Zm14.8 9.2-2.7 2.7h-3.5l-2.4 2.2v-2.2H7.2V4.8h11.9v7.4Z" />
      <path d="M15.7 7.3h1.7v4.6h-1.7V7.3Zm-4.3 0H13v4.6h-1.6V7.3Z" />
    </svg>
  );
}

export function YouTubeIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 5 12 5 12 5s-6 0-7.7.3A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9C6 19 12 19 12 19s6 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
    </svg>
  );
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.2 3h2.3c.2 1.7 1.2 3.2 2.7 4.1 1 .6 2.1.9 3.3.9v2.4a8 8 0 0 1-3.3-.8v6.2A6.2 6.2 0 1 1 9.4 9.7v2.5a3.8 3.8 0 1 0 2.7 3.6V3h2.1Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.7" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.1" cy="6.9" r="1.05" fill="currentColor" />
    </svg>
  );
}

export function DiscordIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.6 5.3A16 16 0 0 0 14.7 4l-.3.6a14.6 14.6 0 0 1 3.5 1.1 12.4 12.4 0 0 0-11.8 0A14.6 14.6 0 0 1 9.6 4.6L9.3 4a16 16 0 0 0-3.9 1.3C2.8 9.3 2.1 13.2 2.4 17a16.2 16.2 0 0 0 4.9 2.5l.8-1.3a10.4 10.4 0 0 1-1.6-.8l.4-.3a11.5 11.5 0 0 0 9.8 0l.4.3c-.5.3-1 .6-1.6.8l.8 1.3A16.2 16.2 0 0 0 21.6 17c.4-4.4-.6-8.2-3-11.7ZM9.1 14.6c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm5.8 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
    </svg>
  );
}

export function SocialIcon({ id, className }: IconProps & { id: SocialLinkId }) {
  switch (id) {
    case "twitch":
      return <TwitchIcon className={className} />;
    case "youtube":
      return <YouTubeIcon className={className} />;
    case "tiktok":
      return <TikTokIcon className={className} />;
    case "instagram":
      return <InstagramIcon className={className} />;
  }
}
