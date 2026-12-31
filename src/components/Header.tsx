import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "./LanguageContext";
import { PlayStoreButton } from "./PlayStoreButton";

export function Header() {
  const { lang, setLang, content } = useLanguage();
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#051613]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 text-white hover:opacity-90 transition"
        >
          <img
            src="/icon.webp"
            alt="Acordaí"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full ring-1 ring-white/15"
          />
          <span className="font-display text-xl tracking-tight text-cream">
            Acordaí
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-white/75">
          {isHome ? (
            <>
              <a
                href="#recursos"
                className="transition hover:text-mint"
              >
                {content.nav.features}
              </a>
              <a
                href="#telas"
                className="transition hover:text-mint"
              >
                {content.nav.screenshots}
              </a>
            </>
          ) : (
            <Link to="/" className="transition hover:text-mint">
              {content.nav.features}
            </Link>
          )}
          <Link
            to="/privacy-policy"
            className="transition hover:text-mint"
          >
            {content.nav.privacy}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang("pt")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                lang === "pt"
                  ? "bg-cream text-[#04241f]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                lang === "en"
                  ? "bg-cream text-[#04241f]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          <PlayStoreButton
            label={content.nav.download}
            size="sm"
            className="hidden sm:inline-flex"
          />
        </div>
      </div>
    </header>
  );
}
