import { PlusIcon } from "@/components/icons";
import { Reveal } from "@/components/motion/reveal";
import { faqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <section id="preguntas" className="arch-top bg-ink">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 pt-28 pb-40 sm:px-8 md:pt-40 md:pb-52 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,8vw,4.2rem)] leading-none">
            Preguntas <span className="text-gold">frecuentes</span>
          </h2>
          <p className="mt-6 max-w-[28ch] text-xl sm:text-2xl">
            ¿Le queda alguna duda? Pregúnteme con toda confianza.
          </p>
        </Reveal>
        <Reveal className="space-y-3.5">
          {faqs.map(({ question, answer, exception }, index) => (
            <details
              key={question}
              open={index === 0}
              className="group rounded-3xl bg-ink-soft ring-1 ring-gold/30 ring-inset"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-3xl px-5 py-4 text-[1.35rem] leading-snug text-gold italic sm:px-6 sm:text-2xl [&::-webkit-details-marker]:hidden">
                {question}
                <PlusIcon className="size-6 shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <div className="max-w-[56ch] space-y-3 px-5 pb-6 text-xl sm:px-6">
                <p>{answer}</p>
                {exception && <p>{exception}</p>}
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
