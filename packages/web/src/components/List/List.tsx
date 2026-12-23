import { forwardRef, type HTMLAttributes, type LiHTMLAttributes, type ReactNode } from "react";
import { cx } from "../../internal/cx";
import "./List.css";

export function List({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx("tl-list", className)} {...rest} />;
}

export interface ListItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, "title" | "onSelect"> {
  leading?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  meta?: ReactNode;
  trailing?: ReactNode;
  active?: boolean;
  selected?: boolean;
  disabled?: boolean;
  density?: "compact" | "comfortable";
  onActivate?: () => void;
  /** Optional label prefix for the main button when title is rich content. */
  activateLabel?: string;
}

export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(function ListItem(
  {
    leading,
    title,
    description,
    meta,
    trailing,
    active = false,
    selected = false,
    disabled = false,
    density = "comfortable",
    onActivate,
    activateLabel,
    className,
    ...rest
  },
  ref,
) {
  const copy = (
    <>
      <span className="tl-list-item__title">{title}</span>
      {description ? <span className="tl-list-item__description">{description}</span> : null}
    </>
  );
  return (
    <li
      ref={ref}
      className={cx("tl-list-item", className)}
      data-active={active ? "true" : undefined}
      data-selected={selected ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      data-density={density}
      {...rest}
    >
      {leading ? <div className="tl-list-item__leading">{leading}</div> : null}
      {onActivate ? (
        <button
          type="button"
          className="tl-list-item__main tl-list-item__main--button"
          disabled={disabled}
          aria-current={active ? "true" : undefined}
          aria-label={activateLabel}
          onClick={onActivate}
        >
          {copy}
        </button>
      ) : (
        <div className="tl-list-item__main" aria-current={active ? "true" : undefined}>{copy}</div>
      )}
      {meta ? <div className="tl-list-item__meta">{meta}</div> : null}
      {trailing ? <div className="tl-list-item__trailing">{trailing}</div> : null}
    </li>
  );
});
