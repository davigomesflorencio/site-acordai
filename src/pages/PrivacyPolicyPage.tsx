import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useLanguage } from "../components/LanguageContext";
import { usePageMeta } from "../components/usePageMeta";
import {
  getPrivacyPolicySections,
  PRIVACY_POLICY_LAST_UPDATED,
  PRIVACY_POLICY_SUMMARY,
} from "../data/privacyPolicy";

export function PrivacyPolicyPage() {
  const { lang, content } = useLanguage();
  const sections = getPrivacyPolicySections(lang);

  usePageMeta(content.seo.privacyTitle, content.seo.privacyDescription);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-mint transition hover:text-cream"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{content.privacyPage.backHome}</span>
          </Link>

          <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-cream">
            {content.privacyPage.heading}
          </h1>
          <p className="mt-2 text-sm text-white/60">
            {PRIVACY_POLICY_LAST_UPDATED[lang]}
          </p>

          <div className="mt-8 space-y-4">
            {sections.map((section) => (
              <section
                key={section.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h2 className="text-lg font-semibold text-cream">
                  {section.title}
                </h2>
                <div className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {section.content}
                </div>
              </section>
            ))}

            <div className="rounded-2xl border border-mint/30 bg-teal-surface/60 p-5 text-center text-sm italic text-mint">
              {PRIVACY_POLICY_SUMMARY[lang]}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
