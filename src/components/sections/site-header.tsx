import { OpenGuideButton } from "@/components/guide/open-guide-button";
import { site } from "@/config/site";

const linkClassName =
  "block px-2.5 py-2.5 text-lg leading-6 text-bone-light transition-colors hover:text-gold";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="py-2 font-display text-xl text-bone-light">
          {site.name}
        </a>
        <nav aria-label="Principal">
          <ul className="flex gap-1">
            <li>
              <OpenGuideButton label="Solicitar música" className={linkClassName}>
                Solicitar
              </OpenGuideButton>
            </li>
            <li>
              <a href="#contacto" className={linkClassName}>
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
