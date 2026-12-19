import { useState } from "react";
import { publicUrl } from "../config/publicUrl";

type AvatarProps = {
  avatarUrl: string;
  monogram: string;
  displayName: string;
};

export function Avatar({ avatarUrl, monogram, displayName }: AvatarProps) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const resolvedAvatarUrl = publicUrl(avatarUrl);
  const showPhoto = resolvedAvatarUrl.length > 0 && !photoFailed;

  return (
    <div className="avatar-shell" aria-hidden={showPhoto ? undefined : true}>
      <div className="avatar-ring" />
      <div className="avatar-core">
        {showPhoto ? (
          <img
            src={resolvedAvatarUrl}
            alt={displayName}
            className="avatar-photo"
            onError={() => setPhotoFailed(true)}
          />
        ) : (
          <svg className="avatar-badge" viewBox="0 0 120 120" role="img" aria-label={`${displayName} monogram`}>
            <defs>
              <linearGradient id="snix-badge" x1="18" y1="12" x2="104" y2="110" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00E5FF" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
              <linearGradient id="snix-badge-fill" x1="20" y1="16" x2="100" y2="108" gradientUnits="userSpaceOnUse">
                <stop stopColor="#12141C" />
                <stop offset="1" stopColor="#0B0C12" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="56" fill="url(#snix-badge-fill)" />
            <circle cx="60" cy="60" r="52" fill="none" stroke="url(#snix-badge)" strokeWidth="1.4" opacity="0.85" />
            <path
              d="M28 78.5 60 24l32 54.5"
              fill="none"
              stroke="url(#snix-badge)"
              strokeWidth="2.2"
              strokeLinejoin="round"
              opacity="0.55"
            />
            <text
              x="60"
              y="70"
              textAnchor="middle"
              fill="#F4F7FF"
              fontFamily="Syne, Outfit, sans-serif"
              fontSize="22"
              fontWeight="800"
              letterSpacing="1.6"
            >
              {monogram}
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
