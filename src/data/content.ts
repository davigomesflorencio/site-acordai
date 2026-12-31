export type Language = "pt" | "en";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=davi.android.alarmapp";
export const PORTFOLIO_URL = "https://davigomesflorencio.com.br/";
export const CONTACT_EMAIL = "davigomesflorencio@gmail.com";

export type FeatureKey =
  | "repeat"
  | "ringtone"
  | "vibration"
  | "snooze"
  | "wearos"
  | "privacy";

export interface FeatureItem {
  key: FeatureKey;
  title: string;
  description: string;
}

export interface ScreenItem {
  src: string;
  title: string;
  alt: string;
}

interface SiteContent {
  seo: {
    homeTitle: string;
    homeDescription: string;
    privacyTitle: string;
    privacyDescription: string;
  };
  nav: {
    features: string;
    screenshots: string;
    privacy: string;
    download: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    bannerAlt: string;
  };
  highlights: string[];
  featuresSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  screenshotsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hint: string;
    screens: ScreenItem[];
  };
  privacySection: {
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    cta: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    tagline: string;
    playStore: string;
    privacyPolicy: string;
    contact: string;
    developer: string;
    rights: string;
  };
  privacyPage: {
    backHome: string;
    heading: string;
  };
}

export const contentByLang: Record<Language, SiteContent> = {
  pt: {
    seo: {
      homeTitle: "Acordaí — Despertador para relógios Wear OS",
      homeDescription:
        "Acordaí: despertador para relógios Wear OS feito em Kotlin com Jetpack Compose. Crie, repita, escolha o toque e adie seus alarmes direto no pulso.",
      privacyTitle: "Política de Privacidade — Acordaí",
      privacyDescription:
        "Política de privacidade do Acordaí, despertador para relógios Wear OS.",
    },
    nav: {
      features: "Recursos",
      screenshots: "Telas",
      privacy: "Privacidade",
      download: "Play Store",
    },
    hero: {
      badge: "Wear OS · Kotlin · Material 3 Expressive",
      title: "Acorde direto no pulso.",
      subtitle:
        "Despertador nativo para relógios Wear OS: crie, repita por dia da semana, escolha o toque e adie seus alarmes sem depender do celular.",
      primaryCta: "Baixar na Play Store",
      secondaryCta: "Explorar telas",
      bannerAlt: "Banner do Acordaí: despertador para relógios Wear OS",
    },
    highlights: [
      "100% no relógio, sem celular",
      "Sem anúncios e sem conta",
      "Zero coleta de dados",
      "Interface Material 3 Expressive",
    ],
    featuresSection: {
      eyebrow: "Feito para o dia a dia",
      title: "Tudo o que um despertador no pulso precisa",
      subtitle:
        "Rápido de configurar na tela redonda, confiável para tocar na hora certa — mesmo após reiniciar o relógio.",
      items: [
        {
          key: "repeat",
          title: "Repetição por dia",
          description:
            "Escolha exatamente os dias da semana em que cada alarme deve tocar.",
        },
        {
          key: "ringtone",
          title: "Toque à sua escolha",
          description:
            "Selecione e ouça a prévia do toque diretamente no relógio antes de salvar.",
        },
        {
          key: "vibration",
          title: "Vibração configurável",
          description:
            "Ligue ou desligue a vibração individualmente em cada alarme.",
        },
        {
          key: "snooze",
          title: "Soneca inteligente",
          description:
            "Adie o alarme por 5 minutos, até 3 vezes, com um toque rápido na tela.",
        },
        {
          key: "wearos",
          title: "Feito para o pulso",
          description:
            "Desenhado para telas redondas do Wear OS com Material 3 Expressive e Jetpack Compose.",
        },
        {
          key: "privacy",
          title: "Sem coleta de dados",
          description:
            "Funciona 100% offline no próprio relógio, sem login, sem rastreamento e sem anúncios.",
        },
      ],
    },
    screenshotsSection: {
      eyebrow: "Galeria Wear OS",
      title: "Veja o Acordaí no relógio",
      subtitle:
        "Botões grandes, alto contraste e navegação pensada para telas circulares.",
      hint: "Toque em qualquer tela para ampliar",
      screens: [
        {
          src: "/screenshots/1.webp",
          title: "Alarme tocando",
          alt: "Alarme tocando, com os botões de soneca e parar",
        },
        {
          src: "/screenshots/2.webp",
          title: "Lista de alarmes",
          alt: "Lista de alarmes do Acordaí no relógio",
        },
        {
          src: "/screenshots/3.webp",
          title: "Tela inicial",
          alt: "Tela inicial do Acordaí",
        },
        {
          src: "/screenshots/4.webp",
          title: "Escolha da hora",
          alt: "Escolha da hora do alarme",
        },
        {
          src: "/screenshots/5.webp",
          title: "Repetição e som",
          alt: "Opções de repetição e som do alarme",
        },
        {
          src: "/screenshots/6.webp",
          title: "Dias da semana",
          alt: "Seleção dos dias da semana",
        },
        {
          src: "/screenshots/7.webp",
          title: "Seleção de toque",
          alt: "Escolha do toque do alarme",
        },
        {
          src: "/screenshots/8.webp",
          title: "Vibração e soneca",
          alt: "Opções de vibração e soneca",
        },
        {
          src: "/screenshots/9.webp",
          title: "Configurações",
          alt: "Tela de configurações do Acordaí",
        },
      ],
    },
    privacySection: {
      eyebrow: "Privacidade em primeiro lugar",
      title: "Seus alarmes ficam só no seu relógio",
      description:
        "O Acordaí nem sequer pede permissão de internet. Não há servidor, cadastro, analytics ou anúncios — apenas um despertador simples e confiável.",
      bullets: [
        "Sem permissão de internet",
        "Sem cadastro ou login",
        "Sem anúncios ou trackers",
      ],
      cta: "Ler Política de Privacidade",
    },
    finalCta: {
      title: "Pronto para acordar sem depender do celular?",
      subtitle:
        "Instale o Acordaí no seu relógio Wear OS gratuitamente pela Google Play Store.",
      button: "Baixar na Play Store",
    },
    footer: {
      tagline: "Despertador nativo para relógios Wear OS.",
      playStore: "Play Store",
      privacyPolicy: "Política de Privacidade",
      contact: "Contato",
      developer: "Davi Gomes Florencio",
      rights: "Desenvolvido por",
    },
    privacyPage: {
      backHome: "Voltar para o Acordaí",
      heading: "Política de Privacidade — Acordaí",
    },
  },
  en: {
    seo: {
      homeTitle: "Acordaí — Alarm clock for Wear OS watches",
      homeDescription:
        "Acordaí: native Wear OS alarm clock built with Kotlin and Jetpack Compose. Create, repeat, pick ringtones and snooze alarms right from your wrist.",
      privacyTitle: "Privacy Policy — Acordaí",
      privacyDescription:
        "Privacy policy of Acordaí, an alarm clock for Wear OS watches.",
    },
    nav: {
      features: "Features",
      screenshots: "Screens",
      privacy: "Privacy",
      download: "Play Store",
    },
    hero: {
      badge: "Wear OS · Kotlin · Material 3 Expressive",
      title: "Wake up from your wrist.",
      subtitle:
        "Native alarm clock for Wear OS watches: set weekly repeats, pick your ringtone, customize vibration and snooze — no phone needed.",
      primaryCta: "Get it on Google Play",
      secondaryCta: "View screens",
      bannerAlt: "Acordaí banner: alarm clock for Wear OS watches",
    },
    highlights: [
      "100% standalone on watch",
      "No ads, no sign-up",
      "Zero data collection",
      "Material 3 Expressive UI",
    ],
    featuresSection: {
      eyebrow: "Built for everyday mornings",
      title: "Everything a wrist alarm clock needs",
      subtitle:
        "Effortless to configure on a round display and reliable enough to ring on time — even after a watch reboot.",
      items: [
        {
          key: "repeat",
          title: "Weekly repeat",
          description:
            "Choose the exact days of the week when each alarm should ring.",
        },
        {
          key: "ringtone",
          title: "Your choice of ringtone",
          description:
            "Browse and preview ringtones directly on your watch before saving.",
        },
        {
          key: "vibration",
          title: "Custom vibration",
          description:
            "Toggle vibration on or off individually for every alarm.",
        },
        {
          key: "snooze",
          title: "Smart snooze",
          description:
            "Snooze for 5 minutes, up to 3 times, with a single tap on the alarm screen.",
        },
        {
          key: "wearos",
          title: "Made for the wrist",
          description:
            "Crafted for round Wear OS displays using Jetpack Compose and Material 3 Expressive.",
        },
        {
          key: "privacy",
          title: "No data collection",
          description:
            "Runs 100% offline on your watch with no account, no analytics, and no ads.",
        },
      ],
    },
    screenshotsSection: {
      eyebrow: "Wear OS Gallery",
      title: "See Acordaí on the watch",
      subtitle:
        "Large touch targets, crisp contrast, and layouts tailored for circular screens.",
      hint: "Click any screen to enlarge",
      screens: [
        {
          src: "/screenshots/1.webp",
          title: "Alarm ringing",
          alt: "Alarm ringing screen with snooze and stop buttons",
        },
        {
          src: "/screenshots/2.webp",
          title: "Alarm list",
          alt: "List of alarms in Acordaí on the watch",
        },
        {
          src: "/screenshots/3.webp",
          title: "Home screen",
          alt: "Acordaí home screen",
        },
        {
          src: "/screenshots/4.webp",
          title: "Time picker",
          alt: "Picking the alarm time",
        },
        {
          src: "/screenshots/5.webp",
          title: "Repeat & sound",
          alt: "Alarm repeat and sound options",
        },
        {
          src: "/screenshots/6.webp",
          title: "Days of the week",
          alt: "Selecting days of the week",
        },
        {
          src: "/screenshots/7.webp",
          title: "Ringtone picker",
          alt: "Choosing the alarm ringtone",
        },
        {
          src: "/screenshots/8.webp",
          title: "Vibration & snooze",
          alt: "Vibration and snooze options",
        },
        {
          src: "/screenshots/9.webp",
          title: "Settings",
          alt: "Acordaí settings screen",
        },
      ],
    },
    privacySection: {
      eyebrow: "Privacy first",
      title: "Your alarms stay on your watch",
      description:
        "Acordaí doesn't even request internet permission. There are no servers, accounts, analytics or ads — just a fast, dependable alarm clock.",
      bullets: [
        "No internet permission",
        "No account or login",
        "No ads or trackers",
      ],
      cta: "Read Privacy Policy",
    },
    finalCta: {
      title: "Ready to wake up without your phone?",
      subtitle:
        "Install Acordaí on your Wear OS watch for free from Google Play.",
      button: "Get it on Google Play",
    },
    footer: {
      tagline: "Native alarm clock for Wear OS watches.",
      playStore: "Play Store",
      privacyPolicy: "Privacy Policy",
      contact: "Contact",
      developer: "Davi Gomes Florencio",
      rights: "Built by",
    },
    privacyPage: {
      backHome: "Back to Acordaí",
      heading: "Privacy Policy — Acordaí",
    },
  },
};
