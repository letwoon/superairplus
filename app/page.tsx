import Image from "next/image";
import { brands, company, mapHref, projects, services } from "@/lib/company";
import { HeroImage, HeroLine, HeroText, Reveal, RevealItem, RevealList } from "./motion";

const wrap = "mx-auto max-w-6xl px-4 sm:px-5";
const button = "inline-flex min-h-12 items-center justify-center rounded-md px-6 font-semibold transition";

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-8 md:mb-10">
      <div className="mb-3 h-1 w-12 bg-gold" />
      <p className="text-sm font-semibold uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl md:text-4xl">{title}</h2>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className={`${wrap} flex h-14 items-center justify-between gap-3 md:h-16`}>
          <a href="#top" className="flex shrink-0 items-center gap-2" aria-label={`${company.shortName} home`}>
            <Image src="/mark-red.png" alt="" width={46} height={24} priority />
            <span className="font-display text-base font-extrabold text-brand max-[380px]:hidden">SUPER AIRPLUS</span>
          </a>
          <nav aria-label="Main" className="flex gap-4 text-sm font-semibold sm:gap-6 md:gap-8">
            <a href="#services" className="py-2 hover:text-brand">Services</a>
            <a href="#projects" className="py-2 hover:text-brand">Projects</a>
            <a href="#contact" className="py-2 hover:text-brand">Contact</a>
          </nav>
          <a
            href={company.whatsapp}
            className="inline-flex min-h-10 items-center rounded-md bg-brand px-4 text-sm font-semibold text-white transition hover:bg-ink max-md:hidden"
          >
            WhatsApp us
          </a>
        </div>
      </header>

      <main id="top">
        <section className="overflow-hidden bg-brand text-white">
          <div className={`${wrap} grid items-center gap-8 py-10 md:grid-cols-[1.2fr_1fr] md:gap-10 md:py-20`}>
            <HeroText>
              <HeroLine>
                <p className="font-semibold text-gold">Iskandar Puteri, Johor</p>
              </HeroLine>
              <HeroLine>
                <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
                  Aircond installation, servicing and repair
                </h1>
              </HeroLine>
              <HeroLine>
                <p className="mt-4 max-w-xl text-base text-white/90 sm:mt-5 sm:text-lg">
                  For homes, shop lots, offices, schools and factories. Over 20 years of air-conditioning experience.
                </p>
              </HeroLine>
              <HeroLine className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <a href={company.whatsapp} className={`${button} bg-gold text-ink hover:bg-white`}>Get a quote on WhatsApp</a>
                <a href={company.phoneHref} className={`${button} border border-white/60 hover:bg-white/10`}>Call {company.phone}</a>
              </HeroLine>
            </HeroText>
            <HeroImage className="relative aspect-[4/3] w-full max-w-sm justify-self-center overflow-hidden rounded-xl md:aspect-[4/5]">
              <Image src="/photos/indoor.jpg" alt="Technician installing a wall-mounted air conditioner" fill priority sizes="(min-width: 768px) 384px, 90vw" className="object-cover" />
            </HeroImage>
          </div>
        </section>

        <section id="services" className={`${wrap} py-14 md:py-20`}>
          <Heading eyebrow="What we do" title="Our services" />
          <RevealList className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {services.map((s) => (
              <RevealItem key={s.title} className="group overflow-hidden rounded-xl border border-black/10 transition-shadow hover:shadow-lg">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-ink/70">{s.text}</p>
                </div>
              </RevealItem>
            ))}
            <RevealItem className="flex flex-col justify-center rounded-xl bg-mist p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold">Not sure what you need?</h3>
              <p className="mt-2 text-ink/70">Send us a photo of your unit and describe the problem.</p>
              <a href={company.whatsapp} className={`${button} mt-5 bg-brand text-white hover:bg-ink`}>Ask on WhatsApp</a>
            </RevealItem>
          </RevealList>
        </section>

        <section aria-labelledby="brands-title" className="bg-mist py-12 md:py-14">
          <div className={wrap}>
            <Reveal>
              <h2 id="brands-title" className="mb-6 text-center font-display text-xl font-bold sm:text-2xl md:mb-8">Brands we handle</h2>
            </Reveal>
            <RevealList className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
              {brands.map((b) => (
                <RevealItem key={b.file} className="relative h-16 rounded-lg bg-white sm:h-20">
                  <Image src={`/brands/${b.file}.png`} alt={b.name} fill sizes="180px" className="object-contain p-2" />
                </RevealItem>
              ))}
            </RevealList>
          </div>
        </section>

        <section id="projects" className={`${wrap} py-14 md:py-20`}>
          <Heading eyebrow="Track record" title="Selected projects" />
          <RevealList className="grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {projects.map((p) => (
              <RevealItem key={p.name}>
                <figure className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <figcaption className="mt-3 font-semibold">{p.name}</figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealList>
        </section>

        <section id="contact" className="bg-ink text-white">
          <div className={`${wrap} grid gap-10 py-14 md:grid-cols-2 md:py-20`}>
            <Reveal>
              <h2 className="font-display text-2xl font-bold sm:text-3xl md:text-4xl">Talk to us</h2>
              <p className="mt-4 text-white/80">Tell us your location, unit type and what you need done.</p>
              <a href={company.whatsapp} className={`${button} mt-8 bg-gold text-ink hover:bg-white max-sm:w-full`}>WhatsApp {company.phone}</a>
            </Reveal>
            <Reveal delay={0.15}>
              <address className="space-y-5 not-italic">
                <p><span className="block text-sm text-gold">Phone</span><a href={company.phoneHref}>{company.phone}</a></p>
                <p><span className="block text-sm text-gold">Email</span><a href={`mailto:${company.email}`} className="break-all">{company.email}</a></p>
                <p><span className="block text-sm text-gold">Address</span><a href={mapHref} className="underline underline-offset-4">{company.address}</a></p>
              </address>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-ink pb-24 pt-6 text-sm text-white/60 md:pb-6">
        <p className={wrap}>{company.name} · {company.regNo}</p>
      </footer>

      <a href={company.whatsapp} className={`${button} fixed inset-x-4 bottom-4 z-20 bg-brand text-white shadow-lg md:hidden`}>
        WhatsApp us
      </a>
    </>
  );
}
