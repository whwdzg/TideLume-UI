import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../internal/cx";
import "./PlaybackBar.css";

export interface PlaybackMedia {
  title: ReactNode;
  subtitle?: ReactNode;
  artwork?: ReactNode;
}

export interface PlaybackBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  media: PlaybackMedia;
  /** Center transport cluster, usually IconButtons + a primary play button. */
  controls: ReactNode;
  /** Right-hand utilities: queue, volume, lyrics, settings, etc. */
  utilities?: ReactNode;
  /** Optional seek/range row rendered above the main bar. */
  progress?: ReactNode;
  /** Optional leading control (collapse / expand, back). */
  leading?: ReactNode;
  compact?: boolean;
  /** aria-label for the region landmark. */
  label?: string;
}

export function PlaybackBar({
  media,
  controls,
  utilities,
  progress,
  leading,
  compact = false,
  label = "正在播放",
  className,
  ...rest
}: PlaybackBarProps) {
  return (
    <div
      role="region"
      aria-label={label}
      className={cx("tl-glass tl-playback-bar", compact && "tl-playback-bar--compact", className)}
      {...rest}
    >
      {progress ? <div className="tl-playback-bar__progress">{progress}</div> : null}
      <div className="tl-playback-bar__row">
        <div className="tl-playback-bar__identity">
          {leading ? <div className="tl-playback-bar__leading">{leading}</div> : null}
          {media.artwork ? <div className="tl-playback-bar__art">{media.artwork}</div> : null}
          <div className="tl-playback-bar__copy">
            <div className="tl-playback-bar__title">{media.title}</div>
            {media.subtitle ? <div className="tl-playback-bar__subtitle">{media.subtitle}</div> : null}
          </div>
        </div>
        <div className="tl-playback-bar__controls">{controls}</div>
        <div className="tl-playback-bar__utilities">{utilities}</div>
      </div>
    </div>
  );
}
