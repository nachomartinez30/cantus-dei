import { CelebrationIcon } from "@/components/art/celebration-icon";
import { Reveal } from "@/components/motion/reveal";
import { celebrationGroups } from "@/data/celebrations";

const toneClassName = {
  joyful: "bg-gold text-ink",
  sober: "bg-ink-soft text-bone ring-[1.5px] ring-gold/55 ring-inset",
};

export function CelebrationsSection() {
  return (
    <section id="celebraciones" className="bg-ink">
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-36 sm:px-8 md:pt-28 md:pb-52">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,8vw,4.5rem)] leading-none">Celebraciones</h2>
          <p className="mt-6 max-w-[46ch] text-xl sm:text-2xl">
            Acompaño con canto y guitarra los momentos de alegría y también los de despedida.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-14 md:mt-16 lg:grid-cols-2 lg:gap-12">
          {celebrationGroups.map(({ title, text, tone, celebrations }) => (
            <div key={title}>
              <Reveal>
                <h3 className="font-display text-[clamp(1.6rem,5vw,2.1rem)] leading-tight text-gold">{title}</h3>
                <p className="mt-2 text-xl">{text}</p>
              </Reveal>
              {/* An arcade, like the side of a temple. */}
              <ul className="mt-7 grid grid-cols-3 gap-2 sm:gap-3.5">
                {celebrations.map(({ name, icon }, index) => (
                  <li key={name}>
                    <Reveal delay={index * 0.12} className="h-full">
                      <div
                        className={`flex h-full flex-col items-center gap-4 rounded-t-full px-1.5 pt-9 pb-6 text-center transition-transform duration-300 sm:pt-14 motion-safe:hover:-translate-y-2 ${toneClassName[tone]}`}
                      >
                        <CelebrationIcon id={icon} className="size-13 shrink-0 sm:size-20" />
                        <span className="grid min-h-[2.3em] place-items-center text-[clamp(1rem,4.4vw,1.35rem)] leading-[1.15]">
                          {name}
                        </span>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
