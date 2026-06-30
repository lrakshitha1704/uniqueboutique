import { cx } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={cx("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cx(
          "text-[11px] tracking-wide-xl uppercase mb-3",
          light ? "text-gold-soft" : "text-gold-dim"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cx(
          "font-display text-3xl sm:text-4xl leading-tight",
          light ? "text-ivory" : "text-charcoal"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cx(
            "mt-4 text-sm leading-relaxed",
            light ? "text-ivory/65" : "text-charcoal/60"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
