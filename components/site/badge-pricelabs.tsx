import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Il badge ufficiale dei partner PriceLabs, con il link al profilo nella
 * loro directory. Il file sta in public/images e non nella libreria foto:
 * e' un marchio altrui, si sostituisce solo se PriceLabs lo cambia.
 *
 * L'originale e' piccolo (250 x 93): `unoptimized` evita di ricomprimerlo,
 * e non va mostrato piu' largo di cosi'.
 */
export function BadgePricelabs({ link, className }: { link: string; className?: string }) {
  return (
    <a href={link} target="_blank" rel="noreferrer" className={cn("block", className)}>
      <Image
        src="/images/pricelabs-partner-badge.png"
        alt="PriceLabs Verified Revenue Management Partner"
        width={250}
        height={93}
        unoptimized
        className="h-auto w-full"
      />
    </a>
  );
}
