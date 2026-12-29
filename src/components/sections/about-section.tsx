import santoDomingo from "@/assets/santo-domingo-oaxaca.jpg";
import { CrossGuitar } from "@/components/art/cross-guitar";
import { TempleBackdrop } from "@/components/art/temple-backdrop";
import { Reveal } from "@/components/motion/reveal";

/** Light like the back of the card, after a hero that is dark like its front. */
export function AboutSection() {
  return (
    <section id="ignacio" className="relative overflow-hidden bg-bone text-ink">
      <TempleBackdrop
        photo={santoDomingo}
        photoClassName="scale-115 object-[45%_60%] blur-[9px] brightness-150 lg:blur-[14px]"
        // Denser behind the text only: above it on phones, on the left from `md` up.
        shadeClassName="bg-bone/42 bg-linear-to-b from-bone/50 via-bone/45 via-45% to-transparent to-70% md:bg-linear-to-r"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[3fr_2fr] md:gap-16 md:py-32">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,7.4vw,4.5rem)] leading-none">
            Ignacio <span className="text-gold-deep">Martínez</span>
          </h2>
          <div aria-hidden="true" className="mt-5 h-0.5 bg-gold-dark" />
          <p className="mt-6 text-2xl text-gold-deep italic sm:text-3xl">
            Más de 17 años sirviendo con la música
          </p>
          <p className="mt-6 max-w-[34ch] text-xl sm:text-2xl">
            Soy cantor y guitarrista. Acompaño la misa con mi voz y mi guitarra, para que el canto
            ayude a la comunidad a orar.
          </p>
        </Reveal>
        <CrossGuitar className="mx-auto w-3/5 max-w-72 md:w-full md:max-w-80" />
      </div>
    </section>
  );
}
