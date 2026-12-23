import { useState, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import { Icon } from "../../internal/Icon";
import "./Avatar.css";

export type AvatarStatus = "online" | "busy" | "away" | "offline";

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  src?: string;
  alt?: string;
  name?: string;
  fallback?: ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  shape?: "circle" | "rounded";
  status?: AvatarStatus;
}

const STATUS_LABEL: Record<AvatarStatus, string> = { online: "在线", busy: "忙碌", away: "离开", offline: "离线" };

function initialsFor(name?: string): string {
  if (!name) return "";
  const trimmed = name.trim();
  if (!trimmed) return "";
  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    const chars = Array.from(words[0]);
    return (chars.length > 2 ? chars.slice(0, 1) : chars.slice(0, 2)).join("").toUpperCase();
  }
  return (Array.from(words[0])[0] + Array.from(words[words.length - 1])[0]).toUpperCase();
}

export function Avatar({
  src,
  alt,
  name,
  fallback,
  size = "md",
  shape = "circle",
  status,
  className,
  ...rest
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;
  const initials = initialsFor(name);
  const label = alt ?? name ?? "头像";

  return (
    <span
      className={cx("tl-avatar", `tl-avatar--${size}`, `tl-avatar--${shape}`, className)}
      role="img"
      aria-label={label}
      {...rest}
    >
      {showImage ? (
        <img
          className="tl-avatar__image"
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(src ?? null)}
        />
      ) : (
        <span className="tl-avatar__fallback" aria-hidden="true">
          {fallback ?? (initials || <Icon name="image" size={16} />)}
        </span>
      )}
      {status ? (
        <>
          <span className="tl-avatar__status" data-status={status} aria-hidden="true" />
          <span className="tl-visually-hidden">{STATUS_LABEL[status]}</span>
        </>
      ) : null}
    </span>
  );
}
