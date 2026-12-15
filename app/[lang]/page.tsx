import Image from "next/image";
import { notFound } from "next/navigation";
import { brands, company, mapHref, projects, services, whatsappHref } from "@/lib/company";
import { dictionaries, hasLocale, localeInfo, locales } from "@/lib/i18n";
import { HeroImage, HeroLine, HeroText, Reveal, RevealItem, RevealList } from "../motion";

const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
const pill = "inline-flex min-h-12 items-center justify-center rounded-full px-7 font-semibold transition";

function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
      <h2 className="font-display text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-ink/70 sm:text-lg">{text}</p>}
      <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-brand" />
    </Reveal>
  );
}

const icon = "h-7 w-7 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]";

// Copy for each card is in lib/i18n.ts under `why`, keyed by id.
const highlights = [
  {
    id: "years",
    tone: "bg-brand text-white shadow-brand/25",
    icon: <svg viewBox="0 0 24 24" className={icon}><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" /></svg>,
  },
  {
    id: "range",
    tone: "bg-brand-dark text-white shadow-brand-dark/25",
    icon: <svg viewBox="0 0 24 24" className={icon}><path d="M3 21V10l6-4v4l6-4v4l6-4v15zM7 17h2M11 17h2M15 17h2" /></svg>,
  },
  {
    id: "brands",
    tone: "bg-blush text-ink shadow-ink/5",
    icon: <svg viewBox="0 0 24 24" className={icon}><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></svg>,
  },
] as const;

const contactIcon = "h-5 w-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = dictionaries[lang];
  const whatsapp = whatsappHref(t.whatsappMessage);
  // The switch links to the other language (there are two).
  const other = localeInfo[locales.find((l) => l !== lang)!];

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className={`${wrap} flex h-14 items-center justify-between gap-3 md:h-16`}>
          <a href="#top" className="flex shrink-0 items-center gap-2" aria-label={t.nav.home}>
            <Image src="/mark-gold.png" alt="" width={46} height={24} priority />
            <span className="font-display text-base font-extrabold text-brand max-sm:hidden">SUPER AIRPLUS</span>
          </a>
          <nav aria-label={t.nav.label} className="flex gap-4 text-sm font-semibold sm:gap-6 md:gap-8">
            <a href="#services" className="py-2 hover:text-brand">{t.nav.services}</a>
            <a href="#projects" className="py-2 hover:text-brand">{t.nav.projects}</a>
            <a href="#contact" className="py-2 hover:text-brand">{t.nav.contact}</a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={other.href}
              hrefLang={other.htmlLang}
              lang={other.htmlLang}
              aria-label={other.switchTo}
              className="inline-flex min-h-10 min-w-12 items-center justify-center gap-1.5 rounded-full border border-ink/15 px-3 text-sm font-semibold transition hover:border-brand hover:text-brand"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] max-sm:hidden">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
              </svg>
              {other.label}
            </a>
            <a
              href={whatsapp}
              className="inline-flex min-h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark max-md:hidden"
            >
              {t.nav.whatsapp}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden bg-linear-to-br from-blush via-white to-mist">
          {/* Mobile: the photo sits behind the text, framed on the technician. Desktop shows it as a card instead. */}
          <Image src="/photos/indoor.jpg" alt="" fill priority sizes="(min-width: 768px) 1px, 100vw" className="-z-20 object-cover object-[center_45%] md:hidden" />
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-white/80 via-white/60 to-white/90 md:hidden" />
          <div className={`${wrap} grid items-center gap-12 pb-24 pt-14 sm:pb-32 sm:pt-20 md:grid-cols-[1.15fr_1fr] md:pb-32 md:pt-16 lg:pb-36`}>
            <HeroText>
              <div className="text-center md:text-left">
                <HeroLine>
                  <p className="inline-block rounded-full bg-white/90 px-4 py-1 text-sm font-semibold text-brand shadow-sm md:bg-blush md:shadow-none">{t.hero.badge}</p>
                </HeroLine>
                <HeroLine>
                  <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-5xl lg:text-[3.25rem]">
                    {t.hero.title}
                  </h1>
                </HeroLine>
                <HeroLine>
                  <p className="mx-auto mt-5 max-w-xl text-base font-medium text-ink/80 sm:text-lg md:mx-0">
                    {t.hero.text}
                  </p>
                </HeroLine>
                <HeroLine className="mt-8 flex flex-col justify-center gap-3 sm:flex-row md:justify-start">
                  <a href={whatsapp} className={`${pill} bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark`}>{t.hero.quote}</a>
                  <a href={company.phoneHref} className={`${pill} border border-ink/15 bg-white hover:border-brand hover:text-brand`}>{t.hero.call} {company.phone}</a>
                </HeroLine>
              </div>
            </HeroText>
            <HeroImage className="relative mx-auto w-full max-w-md max-md:hidden">
              <div className="absolute -right-8 -top-8 -z-10 h-56 w-56 rounded-full bg-brand/10" />
              <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-gold/25" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-ink/20 ring-8 ring-white">
                <Image src="/photos/indoor.jpg" alt={t.hero.photoAlt} fill priority sizes="448px" className="object-cover" />
              </div>
              <div className="absolute -left-8 bottom-10 rounded-2xl bg-white px-5 py-3 shadow-xl shadow-ink/10">
                <p className="font-display text-2xl font-extrabold text-brand">20+</p>
                <p className="text-xs font-semibold text-ink/70">{t.hero.years}</p>
              </div>
            </HeroImage>
          </div>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 bottom-0 h-12 w-full fill-white sm:h-20">
            <path d="M0 80C240 20 480 0 720 40s480 80 720 20v60H0z" />
          </svg>
        </section>

        <section className={`${wrap} py-14 md:py-20`}>
          <SectionTitle title={t.why.title} text={t.why.text} />
          <RevealList className="grid gap-5 md:grid-cols-3 md:gap-6">
            {highlights.map((h) => (
              <RevealItem key={h.id} className={`rounded-2xl p-7 text-center shadow-xl sm:p-8 ${h.tone}`}>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-current/40">{h.icon}</div>
                <h3 className="mt-5 font-display text-lg font-bold">{t.why[h.id].title}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-85">{t.why[h.id].text}</p>
              </RevealItem>
            ))}
          </RevealList>
        </section>

        <section id="services" className={`${wrap} pb-14 md:pb-20`}>
          <SectionTitle title={t.services.title} text={t.services.text} />
          {/* Flex-wrap so an odd last row is centered instead of leaving an empty cell. */}
          <RevealList className="flex flex-wrap justify-center gap-5 md:gap-6">
            {services.map((s) => (
              <RevealItem key={s.id} className="group w-full overflow-hidden sm:w-[calc(50%-0.625rem)] md:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)] rounded-2xl bg-white shadow-lg shadow-ink/5 ring-1 ring-black/5 transition-shadow hover:shadow-xl">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold">{t.services.items[s.id].title}</h3>
                  <p className="mt-2 text-ink/70">{t.services.items[s.id].text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealList>

          <Reveal className="mt-10 grid overflow-hidden rounded-2xl bg-blush shadow-lg shadow-ink/5 md:mt-14 md:grid-cols-2">
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{t.help.title}</h3>
              <p className="mt-3 text-ink/75">{t.help.text}</p>
              <a href={whatsapp} className={`${pill} mt-6 self-start bg-brand text-white hover:bg-brand-dark max-sm:self-stretch`}>{t.help.cta}</a>
            </div>
            <div className="relative min-h-64 md:min-h-80">
              <Image src="/photos/install.jpg" alt={t.help.photoAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </section>

        <section id="brands" className={`${wrap} pb-14 md:pb-20`}>
          <SectionTitle title={t.brands.title} />
          <RevealList className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {brands.map((b) => (
              <RevealItem key={b.file} className="relative h-16 rounded-xl bg-white shadow-md shadow-ink/5 ring-1 ring-black/5 sm:h-20">
                <Image src={`/brands/${b.file}.png`} alt={b.name} fill sizes="180px" className="object-contain p-3" />
              </RevealItem>
            ))}
          </RevealList>
        </section>

        <section id="projects" className="bg-mist py-14 md:py-20">
          <div className={wrap}>
            <SectionTitle title={t.projects.title} text={t.projects.text} />
            <RevealList className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {projects.map((p) => (
                <RevealItem key={p.name}>
                  <figure className="group overflow-hidden rounded-2xl bg-white shadow-lg shadow-ink/5">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <figcaption className="px-5 py-4 font-semibold">{p.name}</figcaption>
                  </figure>
                </RevealItem>
              ))}
            </RevealList>
          </div>
        </section>
      </main>

      <footer id="contact" className="scroll-mt-14 md:scroll-mt-16 bg-ink text-white">
        <div className={`${wrap} pb-28 pt-14 md:pb-10 md:pt-16`}>
          <Reveal className="text-center">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{t.contact.title}</h2>
            <p className="mx-auto mt-3 max-w-md text-white/75">{t.contact.text}</p>
            <div className="mt-6 flex justify-center gap-3">
              <a href={company.phoneHref} aria-label={`${t.contact.call} ${company.phone}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:border-gold hover:text-gold">
                <svg viewBox="0 0 24 24" className={contactIcon}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" /></svg>
              </a>
              <a href={`mailto:${company.email}`} aria-label={`${t.contact.email} ${company.email}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:border-gold hover:text-gold">
                <svg viewBox="0 0 24 24" className={contactIcon}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
              </a>
              <a href={mapHref} aria-label={t.contact.map} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:border-gold hover:text-gold">
                <svg viewBox="0 0 24 24" className={contactIcon}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              </a>
              <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label={t.contact.facebook} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:border-gold hover:text-gold">
                <svg viewBox="0 0 24 24" className={contactIcon}><path d="M15 3h-2a4 4 0 00-4 4v3H7v4h2v7h4v-7h2.5l.5-4h-3V7a1 1 0 011-1h2z" /></svg>
              </a>
            </div>
            <p className="mt-4 text-sm text-white/65">
              <a href={company.phoneHref} className="hover:text-white">{company.phone}</a>
              <span className="mx-2">·</span>
              <a href={`mailto:${company.email}`} className="break-all hover:text-white">{company.email}</a>
            </p>
            <a href={whatsapp} className={`${pill} mt-7 bg-brand text-white hover:bg-brand-dark max-sm:w-full`}>{t.contact.whatsapp} {company.phone}</a>
          </Reveal>

          <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 text-sm text-white/65 md:grid-cols-3 md:items-center">
            <div className="flex items-center gap-2 max-md:justify-center">
              <Image src="/mark-gold.png" alt="" width={38} height={20} />
              <span className="font-display font-extrabold tracking-wide text-white">SUPER AIRPLUS</span>
            </div>
            <address className="text-center not-italic">
              <a href={mapHref} className="hover:text-white">{company.address}</a>
            </address>
            <p className="text-center md:text-right">{company.name}<br />{company.regNo}</p>
          </div>
        </div>
      </footer>

      <a href={whatsapp} className={`${pill} fixed inset-x-4 bottom-4 z-20 bg-brand text-white shadow-lg shadow-brand/30 md:hidden`}>
        {t.nav.whatsapp}
      </a>
    </>
  );
}
