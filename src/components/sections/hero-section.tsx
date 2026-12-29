import naveOcotlan from "@/assets/ocotlan-nave.jpg";
import { HeroGuitar } from "@/components/art/hero-guitar";
import { TempleBackdrop } from "@/components/art/temple-backdrop";
import { OpenGuideButton } from "@/components/guide/open-guide-button";
import { ArrowDownIcon, WhatsAppIcon } from "@/components/icons";
import { AnimatedTitle } from "@/components/motion/animated-title";
import { StartButton } from "@/components/strings/start-button";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { site } from "@/config/site";

/**
 * Portrait screens stack the guitar over the name; landscape ones follow the
 * card, where the guitar takes the left side at full height.
 */
export function HeroSection() {
  return (
    <section
      id="inicio"
      // On portrait screens the guitar leaves room for the text and the hint to fit in the first view,
      // and starts lower, so that its neck shows below the header.
      className="relative flex min-h-svh [--guitar:clamp(10.5rem,100svh-23.75rem,56svh)] [--neck:calc(1.5rem+var(--guitar)*0.12)] flex-col justify-end overflow-hidden bg-ink landscape:justify-center"
    >
      {/* On portrait screens the photo is taller, so that the altar shows above the name. */}
      <TempleBackdrop
        photo={naveOcotlan}
        photoClassName="scale-105 blur-[1.5px] lg:blur-[3px] portrait:-top-[30%]! portrait:h-[130%]!"
        shadeClassName="bg-ink/78 bg-linear-to-b from-ink/70 via-transparent to-ink"
        isFirstView
      />
      <HeroGuitar className="absolute top-(--neck) left-0 h-[calc(var(--guitar)-var(--neck)*0.94)] w-auto overflow-visible landscape:top-0 landscape:h-full" />
      <StartButton
        targetId="ignacio"
        className="absolute inset-0 flex size-full flex-col items-center justify-end pb-3 landscape:pr-[5vw] landscape:pl-[calc(55svh+5vw)]"
      >
        <span
          data-hint
          className="flex motion-safe:animate-rise-in flex-col items-center gap-0.5 [@media(orientation:landscape)_and_(max-height:30rem)]:flex-row [@media(orientation:landscape)_and_(max-height:30rem)]:gap-2 text-lg text-bone-light"
          style={{ animationDelay: "1900ms" }}
        >
          Toque para ver más
          <ArrowDownIcon className="size-6 text-gold motion-safe:animate-nudge" style={{ animationDelay: "2700ms" }} />
        </span>
      </StartButton>

      {/* Taps on the text reach the button behind it; the two links take their own. */}
      <div className="pointer-events-none relative w-full px-5 pt-[calc(var(--guitar)+1rem)] pb-20 text-center sm:px-8 landscape:pt-14 landscape:pb-18 [@media(orientation:landscape)_and_(max-height:30rem)]:pb-14 landscape:pr-[5vw] landscape:pl-[calc(55svh+5vw)]">
        <div className="mx-auto w-fit max-w-full">
          <h1 className="font-display text-[clamp(3.25rem,17vw,8rem)] leading-[0.95] whitespace-nowrap text-bone-light landscape:text-[clamp(3rem,8.4vw,8rem)]">
            <AnimatedTitle words={[{ text: "Cantus" }, { text: "Dei", className: "text-gold" }]} />
          </h1>
          <div
            aria-hidden="true"
            className="mt-4 h-0.5 bg-gold motion-safe:animate-rule-in"
            style={{ animationDelay: "1300ms" }}
          />
          <p
            className="mt-3 motion-safe:animate-rise-in font-caps text-[clamp(1rem,4.6vw,1.6rem)] tracking-[0.14em] landscape:text-[clamp(1rem,2.1vw,1.6rem)]"
            style={{ animationDelay: "1500ms" }}
          >
            Canto · Guitarra · Fe
          </p>
          <p
            className="mt-4 motion-safe:animate-rise-in text-[clamp(1.4rem,3vw,2rem)] italic"
            style={{ animationDelay: "1700ms" }}
          >
            {site.tagline}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap *:pointer-events-auto items-center justify-center gap-x-6 gap-y-3">
          <WhatsAppLink className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-gold px-6 text-ink transition-colors hover:bg-bone-light">
            <WhatsAppIcon className="size-5" />
            Contácteme
          </WhatsAppLink>
          <OpenGuideButton className="inline-flex min-h-12 items-center underline decoration-gold decoration-1 underline-offset-8 transition-colors hover:text-gold">
            Solicitar música
          </OpenGuideButton>
        </div>
      </div>
    </section>
  );
}
