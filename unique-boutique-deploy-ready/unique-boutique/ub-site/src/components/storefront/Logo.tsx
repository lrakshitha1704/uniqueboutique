import Image from "next/image";
import Link from "next/link";

export function Logo({
  variant = "full",
  href = "/",
}: {
  variant?: "full" | "mark";
  href?: string;
}) {
  if (variant === "mark") {
    return (
      <Link href={href} className="flex items-center gap-2.5 shrink-0">
        <Image
          src="/images/logo-mark.png"
          alt="Unique Boutique"
          width={40}
          height={40}
          className="h-9 w-9 object-contain"
        />
        <span className="font-display text-lg tracking-wide text-gold-soft">
          UB
        </span>
      </Link>
    );
  }

  return (
    <Link href={href} className="flex items-center gap-3 shrink-0">
      <Image
        src="/images/logo-mark.png"
        alt="Unique Boutique"
        width={48}
        height={48}
        className="h-11 w-11 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl tracking-wide text-ivory">
          Unique Boutique
        </span>
        <span className="text-[10px] tracking-wide-xl text-gold-soft uppercase mt-1">
          House of Handlooms
        </span>
      </span>
    </Link>
  );
}
