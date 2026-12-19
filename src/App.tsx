import { Avatar } from "./components/Avatar";
import { ArrowIcon, DiscordIcon, SocialIcon, TipIcon } from "./components/Icons";
import { profile } from "./config/profile";

const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

function discordHref(url: string) {
  return url.trim();
}

function taglineLines(tagline: string) {
  const parts = tagline.split(" • ");
  if (parts.length < 4) return [tagline];
  return [parts.slice(0, 3).join(" • "), parts.slice(3).join(" • ")];
}

function tipTitleLines(title: string) {
  const [lead, rest] = title.split(" — ");
  if (!rest) return [title];
  return [lead, rest];
}

export default function App() {
  const discordUrl = discordHref(profile.discordInviteUrl);
  const discordLive = discordUrl.length > 0;
  const tipTitle = tipTitleLines(profile.tip.title);

  return (
    <div className="page">
      <div className="ambient ambient-cyan" />
      <div className="ambient ambient-purple" />
      <div className="grid-fade" />

      <main className="shell">
        <header className="hero">
          <Avatar
            avatarUrl={profile.avatarUrl}
            monogram={profile.monogram}
            displayName={profile.displayName}
          />

          <div className="identity">
            <h1 className="display-name">{profile.displayName}</h1>
            <p className="handle-pill">{profile.handle}</p>
          </div>

          <p className="tagline">
            {taglineLines(profile.tagline).map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <p className="status-pill">
            <span className="status-dot" />
            {profile.statusLabel}
          </p>
        </header>

        <a
          className="support-card"
          href={profile.tip.href}
          aria-label={`${profile.tip.title}. ${profile.tip.subtitle}`}
          {...externalLinkProps}
        >
          <span className="support-icon">
            <TipIcon className="icon-md" />
          </span>
          <span className="support-copy">
            <span className="support-title">
              {tipTitle.length === 2 ? (
                <>
                  <span className="support-title-lead">{tipTitle[0]}</span>
                  <span className="support-title-sep"> — </span>
                  <span className="support-title-rest">{tipTitle[1]}</span>
                </>
              ) : (
                profile.tip.title
              )}
            </span>
            <span className="support-subtitle">{profile.tip.subtitle}</span>
          </span>
          <ArrowIcon className="icon-sm support-arrow" />
        </a>

        <nav className="link-stack" aria-label="Social and stream links">
          {profile.links.map((link) => (
            <a
              key={link.id}
              className={`link-card accent-${link.id}`}
              href={link.href}
              {...externalLinkProps}
            >
              <span className="link-icon">
                <SocialIcon id={link.id} className="icon-md" />
              </span>
              <span className="link-copy">
                <span className="link-label">{link.label}</span>
                <span className="link-subtitle">{link.subtitle}</span>
              </span>
              <ArrowIcon className="icon-sm link-arrow" />
            </a>
          ))}

          {discordLive ? (
            <a className="link-card accent-discord" href={discordUrl} {...externalLinkProps}>
              <span className="link-icon">
                <DiscordIcon className="icon-md" />
              </span>
              <span className="link-copy">
                <span className="link-label">{profile.discord.label}</span>
                <span className="link-subtitle">{profile.discord.subtitle}</span>
              </span>
              <ArrowIcon className="icon-sm link-arrow" />
            </a>
          ) : (
            <div className="link-card link-card-pending" aria-disabled="true">
              <span className="link-icon">
                <DiscordIcon className="icon-md" />
              </span>
              <span className="link-copy">
                <span className="link-label">{profile.discord.pendingLabel}</span>
              </span>
            </div>
          )}
        </nav>

        <section className="schedule-card" aria-labelledby="schedule-heading">
          <div className="schedule-head">
            <h2 id="schedule-heading">Weekly Stream Schedule</h2>
            <span>{profile.scheduleTimezone}</span>
          </div>
          <ul className="schedule-list">
            {profile.schedule.map((slot) => (
              <li key={slot.days} className={slot.flagship ? "schedule-row flagship" : "schedule-row"}>
                <span className="schedule-days">{slot.days}</span>
                <span className="schedule-time">{slot.time}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="site-footer">{profile.footer}</footer>
      </main>
    </div>
  );
}
