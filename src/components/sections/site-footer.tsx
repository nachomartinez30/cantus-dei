import { SocialIcon } from "@/components/icons";
import { photoCredits, site, socials } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center sm:flex-row sm:justify-between sm:px-8 sm:text-left">
        <div>
          <p className="font-display text-2xl">
            Cantus <span className="text-gold">Dei</span>
          </p>
          <p className="text-lg italic">{site.tagline}</p>
        </div>
        <ul className="flex gap-1" aria-label="Redes sociales">
          {socials.map(({ id, name, url }) => (
            <li key={id}>
              {url ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-12 place-items-center text-gold transition-colors hover:text-bone-light"
                >
                  <SocialIcon id={id} className="size-7" />
                  <span className="sr-only">{name}</span>
                </a>
              ) : (
                <span title={`${name}: próximamente`} className="grid size-12 place-items-center text-gold/60">
                  <SocialIcon id={id} className="size-7" />
                  <span className="sr-only">{name}: próximamente</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="px-5 pb-8 text-center text-base text-bone/70">
        <p>Fotos de fondo, recortadas y desenfocadas:</p>
        <ul>
          {photoCredits.map(({ title, author, sourceUrl, license, licenseUrl }) => (
            <li key={sourceUrl}>
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {title}
              </a>
              , de {author} (
              <a href={licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {license}
              </a>
              )
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
