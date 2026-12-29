type Word = { text: string; className?: string };

const FIRST_LETTER_MS = 500;
const LETTER_STEP_MS = 85;

/**
 * Words whose letters come into focus one after another on load. It is CSS only,
 * so it also works without JavaScript; screen readers get the plain text.
 */
export function AnimatedTitle({ words }: { words: Word[] }) {
  return (
    <>
      <span className="sr-only">{words.map(({ text }) => text).join(" ")}</span>
      <span aria-hidden="true">
        {words.map(({ text, className }, wordIndex) => {
          const lettersBefore = words.slice(0, wordIndex).reduce((total, word) => total + word.text.length, 0);
          return (
            <span key={text} className={className}>
              {wordIndex > 0 && " "}
              {Array.from(text, (letter, index) => (
                <span
                  key={index}
                  data-letter
                  className="inline-block motion-safe:animate-letter-in"
                  style={{ animationDelay: `${FIRST_LETTER_MS + (lettersBefore + index) * LETTER_STEP_MS}ms` }}
                >
                  {letter}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </>
  );
}
