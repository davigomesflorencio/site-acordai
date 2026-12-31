import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  AlarmClock,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Music,
  ShieldCheck,
  Vibrate,
  Watch,
  X,
} from "lucide-react";
import type { FeatureKey } from "../data/content";
import { useLanguage } from "../components/LanguageContext";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { PlayStoreButton } from "../components/PlayStoreButton";
import { usePageMeta } from "../components/usePageMeta";

const featureIcons: Record<FeatureKey, ReactNode> = {
  repeat: <CalendarDays className="h-5 w-5" />,
  ringtone: <Music className="h-5 w-5" />,
  vibration: <Vibrate className="h-5 w-5" />,
  snooze: <AlarmClock className="h-5 w-5" />,
  wearos: <Watch className="h-5 w-5" />,
  privacy: <ShieldCheck className="h-5 w-5" />,
};

export function LandingPage() {
  const { content } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  usePageMeta(content.seo.homeTitle, content.seo.homeDescription);

  const screens = content.screenshotsSection.screens;
  const totalScreens = screens.length;

  useEffect(() => {
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "instant" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % totalScreens
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + totalScreens) % totalScreens
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, totalScreens]);

  const activeScreen = selectedIndex !== null ? screens[selectedIndex] : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-teal-surface/70 px-4 py-1.5 text-xs font-medium text-mint">
                <Watch className="h-3.5 w-3.5" />
                <span>{content.hero.badge}</span>
              </div>

              <img
                src="/icon.webp"
                alt="Acordaí"
                width={88}
                height={88}
                className="mb-6 h-20 w-20 sm:h-24 sm:w-24 rounded-full shadow-2xl shadow-black/50 ring-2 ring-cream/25"
              />

              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-cream leading-[1.06]">
                {content.hero.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base sm:text-xl text-white/75 leading-relaxed">
                {content.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <PlayStoreButton label={content.hero.primaryCta} size="lg" />
                <a
                  href="#telas"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-base font-medium text-white transition hover:border-mint/40 hover:bg-white/10"
                >
                  {content.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Banner Showcase */}
            <div className="mt-12 sm:mt-16">
              <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-teal-deep shadow-2xl shadow-black/60">
                <img
                  src="/screenshots/banner.webp"
                  alt={content.hero.bannerAlt}
                  width={1600}
                  height={800}
                  fetchPriority="high"
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Highlights Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {content.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/85"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-mint" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="recursos" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">
                {content.featuresSection.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-cream">
                {content.featuresSection.title}
              </h2>
              <p className="mt-3 text-base text-white/70">
                {content.featuresSection.subtitle}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {content.featuresSection.items.map((feature) => (
                <article
                  key={feature.key}
                  className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6 transition hover:border-mint/35 hover:from-teal-surface/70"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-mint/15 text-mint ring-1 ring-mint/25 transition group-hover:bg-mint group-hover:text-teal-deep">
                    {featureIcons[feature.key]}
                  </div>
                  <h3 className="text-lg font-semibold text-cream">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Screenshots Gallery */}
        <section
          id="telas"
          className="scroll-mt-20 border-y border-white/10 bg-black/25 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">
                {content.screenshotsSection.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-cream">
                {content.screenshotsSection.title}
              </h2>
              <p className="mt-3 text-base text-white/70">
                {content.screenshotsSection.subtitle}
              </p>
              <p className="mt-2 text-xs text-white/45">
                {content.screenshotsSection.hint}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8">
              {screens.map((screen, index) => (
                <button
                  key={screen.src}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="group flex flex-col items-center gap-3.5 rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6 text-center transition hover:border-mint/40 hover:bg-white/[0.05] cursor-pointer focus-visible:outline-2 focus-visible:outline-mint"
                >
                  <div className="relative rounded-full bg-black p-1.5 shadow-xl shadow-black/70 ring-2 ring-white/15 transition duration-300 group-hover:scale-[1.04] group-hover:ring-mint/60">
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      width={440}
                      height={440}
                      loading="lazy"
                      decoding="async"
                      className="h-36 w-36 sm:h-48 sm:w-48 rounded-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-medium text-white/85 group-hover:text-cream">
                    {screen.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy Promise */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="rounded-3xl border border-mint/20 bg-gradient-to-br from-teal-surface/90 via-teal-deep to-[#041916] p-8 sm:p-12 shadow-2xl shadow-black/40">
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-mint">
                    <ShieldCheck className="h-4 w-4" />
                    <span>{content.privacySection.eyebrow}</span>
                  </p>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-cream">
                    {content.privacySection.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/75">
                    {content.privacySection.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {content.privacySection.bullets.map((bullet) => (
                      <span
                        key={bullet}
                        className="rounded-full border border-mint/25 bg-black/25 px-3.5 py-1 text-xs font-medium text-mint"
                      >
                        {bullet}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0">
                  <Link
                    to="/privacy-policy"
                    className="inline-flex items-center justify-center rounded-full border border-cream/30 bg-cream/10 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-cream hover:text-teal-deep"
                  >
                    {content.privacySection.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-cream">
              {content.finalCta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg text-white/70">
              {content.finalCta.subtitle}
            </p>
            <div className="mt-8">
              <PlayStoreButton label={content.finalCta.button} size="lg" />
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Lightbox Modal */}
      {activeScreen && selectedIndex !== null && (
        <dialog
          open
          aria-modal="true"
          aria-label={activeScreen.title}
          className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-transparent p-4"
        >
          <button
            type="button"
            aria-label="Close modal backdrop"
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm cursor-default"
          />
          <div className="relative z-10 flex w-full max-w-md flex-col items-center rounded-3xl border border-white/15 bg-[#071e1a] p-6 sm:p-8 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/5 p-2 text-white/80 transition hover:bg-white/15 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mt-2 rounded-full bg-black p-2 ring-2 ring-mint/40 shadow-2xl">
              <img
                src={activeScreen.src}
                alt={activeScreen.alt}
                width={440}
                height={440}
                className="h-64 w-64 sm:h-72 sm:w-72 rounded-full object-cover"
              />
            </div>

            <h3 className="mt-5 text-xl font-semibold text-cream">
              {activeScreen.title}
            </h3>
            <p className="mt-1.5 text-sm text-white/70">{activeScreen.alt}</p>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + totalScreens) % totalScreens
                  )
                }
                aria-label="Previous screenshot"
                className="rounded-full border border-white/15 bg-white/5 p-2.5 text-white transition hover:border-mint/50 hover:text-mint cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-xs font-medium text-white/60 tabular-nums">
                {selectedIndex + 1} / {totalScreens}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % totalScreens)
                }
                aria-label="Next screenshot"
                className="rounded-full border border-white/15 bg-white/5 p-2.5 text-white transition hover:border-mint/50 hover:text-mint cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
