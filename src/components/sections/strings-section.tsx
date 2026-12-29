import { Reveal } from "@/components/motion/reveal";
import { GuitarStrings } from "@/components/strings/guitar-strings";

export function StringsSection() {
  return (
    <section id="cuerdas" className="arch-top bg-ink pt-20 pb-4 md:pt-28">
      <Reveal className="mx-auto max-w-6xl px-5 pb-6 text-center sm:px-8">
        <h2 className="font-display text-[clamp(2.1rem,6vw,3.4rem)] leading-none">
          Quien canta, <span className="whitespace-nowrap text-gold">ora dos veces</span>
        </h2>
        <p className="mt-3 text-xl italic">y cada cuerda acompaña su oración.</p>
      </Reveal>
      <GuitarStrings />
    </section>
  );
}
