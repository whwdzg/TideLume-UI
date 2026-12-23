import type { ReactNode } from "react";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function DemoCard({
  title,
  kicker,
  note,
  wide = false,
  className,
  children,
}: {
  title: string;
  kicker: string;
  note?: string;
  wide?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article className={cx("demo-card", wide && "demo-card--wide", className)}>
      <header className="demo-card__header">
        <div>
          <span className="demo-card__kicker">{kicker}</span>
          <h3>{title}</h3>
        </div>
        {note ? <p>{note}</p> : null}
      </header>
      <div className="demo-card__stage">{children}</div>
    </article>
  );
}

export function DemoRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("demo-row", className)}>{children}</div>;
}

export function DemoLabel({ children }: { children: ReactNode }) {
  return <span className="demo-label">{children}</span>;
}
