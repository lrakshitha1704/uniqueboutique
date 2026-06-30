import { cx } from "@/lib/utils";

export function FormCard({
  number,
  title,
  subtitle,
  children,
  highlight = false,
}: {
  number: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <section
      className={cx(
        "rounded-lg border bg-white p-6 sm:p-7",
        highlight ? "border-forest/25 bg-forest/[0.025]" : "border-charcoal/10"
      )}
    >
      <div className="mb-5">
        <h3 className="font-display text-lg text-charcoal flex items-baseline gap-2">
          <span className="text-gold-dim">{number}.</span> {title}
        </h3>
        {subtitle && <p className="text-xs text-charcoal/45 mt-1">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

export function FormField({
  label,
  required,
  hint,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("flex flex-col gap-1.5", className)}>
      <label className="text-[11px] tracking-wide uppercase text-charcoal/60">
        {label} {required && <span className="text-forest">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] text-charcoal/40">{hint}</p>}
    </div>
  );
}

export const inputClass =
  "w-full border border-charcoal/15 rounded-md px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/35 focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest/30 transition-colors bg-white";

export const selectClass = inputClass + " appearance-none bg-white";

export const textareaClass = inputClass + " resize-none";
