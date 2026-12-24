import * as React from "react";

export const Section: React.FC<{
  title: string;
  description?: string;
  children: React.ReactNode;
}> = ({ title, description, children }) => (
  <section className="flex flex-col gap-3">
    <header className="flex flex-col gap-1">
      <h2 className="text-title-3 text-[var(--text-strong)]">{title}</h2>
      {description && (
        <p className="text-body-2 text-[var(--text-muted)] max-w-prose">
          {description}
        </p>
      )}
    </header>
    <div>{children}</div>
  </section>
);

export const Page: React.FC<{
  eyebrow?: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}> = ({ eyebrow, title, intro, children }) => (
  <div className="flex flex-col gap-10 max-w-6xl mx-auto p-10">
    <header className="flex flex-col gap-2 pb-6 border-b border-[var(--border-subtle)]">
      {eyebrow && (
        <span className="text-caption-1 uppercase tracking-[0.08em] text-[var(--text-brand)] font-semibold">
          {eyebrow}
        </span>
      )}
      <h1 className="text-title-1 text-[var(--text-strong)]">{title}</h1>
      {intro && (
        <p className="text-body-1 text-[var(--text-muted)] max-w-prose">
          {intro}
        </p>
      )}
    </header>
    <div className="flex flex-col gap-10">{children}</div>
  </div>
);

export const Code: React.FC<React.HTMLAttributes<HTMLElement>> = ({
  className,
  children,
  ...props
}) => (
  <code
    className={[
      "font-mono text-[11px] px-1.5 py-0.5",
      "bg-[var(--bg-muted)] text-[var(--text-default)]",
      "rounded-[var(--radius-sm)]",
      className,
    ]
      .filter(Boolean)
      .join(" ")}
    {...props}
  >
    {children}
  </code>
);

export const Swatch: React.FC<{
  name: string;
  value: string;
  description?: string;
  /** Background applied to the chip. Defaults to `var(--{name})`. */
  background?: string;
  /** Force a dark or light label color (for very pale or very dark backgrounds). */
  labelOn?: "dark" | "light";
}> = ({ name, value, description, background, labelOn }) => {
  const bg = background ?? `var(--${name})`;
  return (
    <div className="flex flex-col gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-default)] overflow-hidden">
      <div
        className="h-16 w-full"
        style={{ background: bg }}
        role="img"
        aria-label={`${name} sample`}
      />
      <div className="flex flex-col gap-0.5 px-3 pb-3">
        <Code>{`--${name}`}</Code>
        <span
          className={
            labelOn === "light"
              ? "text-[11px] text-[var(--text-muted)]"
              : "text-[11px] font-mono text-[var(--text-muted)]"
          }
        >
          {value}
        </span>
        {description && (
          <span className="text-[11px] text-[var(--text-muted)] mt-0.5">
            {description}
          </span>
        )}
      </div>
    </div>
  );
};
