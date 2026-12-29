import { OpenGuideButton } from "@/components/guide/open-guide-button";
import { Reveal } from "@/components/motion/reveal";
import { requestSteps } from "@/data/request-steps";

/** On wide screens the cards go up like stairs towards the last step. */
const stairClassNames = ["lg:mt-24", "lg:mt-16", "lg:mt-8", ""];

export function StepsSection() {
  return (
    <section id="pasos" className="arch-top bg-bone text-ink">
      <div className="mx-auto max-w-6xl px-5 pt-28 pb-36 sm:px-8 md:pt-40 md:pb-48">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,8vw,4.5rem)] leading-none">
            Solicitarla <span className="whitespace-nowrap text-gold-dark">es sencillo</span>
          </h2>
          <p className="mt-6 max-w-[46ch] text-xl sm:text-2xl">Una guía le acompañará paso a paso.</p>
        </Reveal>
        <ol className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {requestSteps.map(({ id, title, summary }, index) => (
            <li key={id} className={stairClassNames[index]}>
              <Reveal delay={index * 0.12}>
                <div className="rounded-3xl bg-[#fbf6ee] px-6 pt-7 pb-8 shadow-xl shadow-gold-deep/20 transition-transform duration-300 motion-safe:hover:-translate-y-2">
                  <span
                    aria-hidden="true"
                    className="grid size-15 place-items-center rounded-full bg-gold font-display text-4xl leading-none"
                  >
                    {index + 1}
                  </span>
                  <h3 className="mt-5 font-display text-[1.7rem] leading-tight">{title}</h3>
                  <p className="mt-2 text-xl leading-snug">{summary}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-14 text-center">
          <OpenGuideButton className="min-h-15 rounded-full bg-ink px-9 text-[1.4rem] text-bone-light transition-colors hover:bg-gold-deep">
            Comenzar mi solicitud
          </OpenGuideButton>
        </Reveal>
      </div>
    </section>
  );
}
