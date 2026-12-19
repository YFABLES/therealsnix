export type SocialLinkId = "twitch" | "youtube" | "tiktok" | "instagram";

export type SocialLink = {
  id: SocialLinkId;
  label: string;
  subtitle: string;
  href: string;
};

export type ScheduleSlot = {
  days: string;
  time: string;
  flagship?: boolean;
};

export const profile = {
  displayName: "THE REAL SNIX",
  handle: "@TheRealSnix",
  tagline: "Call of Duty • RPGs • Scary Games • Pokémon & MTG Pack Openings",
  statusLabel: "Welcome to Snix Nation",
  monogram: "SNIX",
  /** Drop a photo at public/avatar.png and set this to "/avatar.png". Empty keeps the SNIX badge. The app prefixes this with import.meta.env.BASE_URL. */
  avatarUrl: "",
  tip: {
    title: "Support the Stream — Send a Tip",
    subtitle: "Triggers live on-stream meme alerts!",
    href: "https://streamelements.com/therealsnix_/tip",
  },
  links: [
    {
      id: "twitch",
      label: "Twitch",
      subtitle: "Watch Live Streams",
      href: "https://www.twitch.tv/therealsnix_",
    },
    {
      id: "youtube",
      label: "YouTube",
      subtitle: "Full Videos & Shorts",
      href: "https://www.youtube.com/@TheRealSnix",
    },
    {
      id: "tiktok",
      label: "TikTok",
      subtitle: "Daily Gaming Clips",
      href: "https://www.tiktok.com/@therealsnix",
    },
    {
      id: "instagram",
      label: "Instagram",
      subtitle: "@therealsnix",
      href: "https://www.instagram.com/therealsnix/",
    },
  ] satisfies SocialLink[],
  discord: {
    label: "SNIX NATION Discord",
    subtitle: "Join the Community",
    pendingLabel: "SNIX NATION Discord — Invite Link Dropping Soon",
  },
  /** Permanent invite. Leave empty to show the non-clickable “dropping soon” badge. */
  discordInviteUrl: "https://discord.gg/JU2KHqZ2X",
  scheduleTimezone: "Mountain Time",
  schedule: [
    { days: "Mon & Thu", time: "10:00 AM MT" },
    { days: "Wed (Flagship)", time: "7:00 PM MT", flagship: true },
    { days: "Sat", time: "8:30 AM MT" },
  ] satisfies ScheduleSlot[],
  footer: "© 2026 TheRealSnix • Snix Nation",
} as const;
