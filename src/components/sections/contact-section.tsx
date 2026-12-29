import { SILHOUETTE_BODY, SILHOUETTE_STRINGS } from "@/components/art/guitar-paths";
import { OpenGuideButton } from "@/components/guide/open-guide-button";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { site } from "@/config/site";

export function ContactSection() {
  return (
    <section id="contacto" className="arch-top overflow-hidden bg-gold text-ink">
      <svg
        aria-hidden="true"
        viewBox="0 0 330 600"
        className="absolute top-0 -left-10 h-full w-auto fill-ink opacity-15"
      >
        {[...SILHOUETTE_BODY, ...SILHOUETTE_STRINGS].map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <Reveal className="relative mx-auto max-w-5xl px-5 pt-32 pb-20 text-center sm:px-8 md:pt-44 md:pb-32">
        <h2 className="font-display text-[clamp(2.6rem,8.5vw,5.5rem)] leading-none text-balance">
          Será un gusto acompañarle
        </h2>
        <p className="mx-auto mt-6 max-w-[36ch] text-xl sm:text-2xl">
          Escríbame y con mucho gusto le atenderé.
        </p>
        <WhatsAppLink className="mt-9 inline-flex min-h-17 items-center gap-3.5 rounded-full bg-ink px-8 text-[clamp(1.5rem,6vw,2.25rem)] leading-none text-bone-light transition-colors hover:bg-gold-deep">
          <WhatsAppIcon className="size-8" />
          <span>
            <span className="sr-only">Escribir por WhatsApp al </span>
            {site.whatsapp.display}
          </span>
        </WhatsAppLink>
        <p className="mt-8 text-lg">
          ¿Desea música para una misa?{" "}
          <OpenGuideButton className="min-h-12 underline underline-offset-4 transition-opacity hover:opacity-70">
            Solicítela paso a paso
          </OpenGuideButton>
        </p>
      </Reveal>
    </section>
  );
}
