import { Link } from "react-router-dom";
import {
  CONTACT_EMAIL,
  PLAY_STORE_URL,
  PORTFOLIO_URL,
} from "../data/content";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-[#04110f]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3.5">
          <img
            src="/icon.webp"
            alt="Acordaí"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full ring-1 ring-white/15"
          />
          <div>
            <p className="font-display text-lg text-cream">Acordaí</p>
            <p className="text-xs text-white/60">{content.footer.tagline}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/70">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-mint"
          >
            {content.footer.playStore}
          </a>
          <Link to="/privacy-policy" className="transition hover:text-mint">
            {content.footer.privacyPolicy}
          </Link>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="transition hover:text-mint"
          >
            {content.footer.contact}
          </a>
        </div>

        <p className="text-xs text-white/50">
          {content.footer.rights}{" "}
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noreferrer"
            className="text-white/75 underline decoration-white/25 underline-offset-4 transition hover:text-mint"
          >
            {content.footer.developer}
          </a>
        </p>
      </div>
    </footer>
  );
}
