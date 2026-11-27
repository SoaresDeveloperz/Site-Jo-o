import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site, waLink } from "@/content/site";
import { Header } from "@/components/Header";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";

// Coloque uma foto em public/fotos/joao.jpg e ela aparece no topo do site.
const heroPhoto = fs.existsSync(path.join(process.cwd(), "public/fotos/joao.jpg"))
  ? "/fotos/joao.jpg"
  : null;

function SectionTitle({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`mb-14 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-muted">{text}</p>}
    </div>
  );
}

const btnPrimary =
  "glow inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-black transition hover:brightness-110";
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-surface px-6 py-3 font-semibold transition hover:border-accent/60";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[700px] rounded-full bg-accent/10 blur-[120px]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-xs text-muted">
                <span className="size-2 animate-pulse rounded-full bg-accent" />
                {site.hero.badge}
              </span>
              <h1 className="mt-7 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl">
                Sua <span className="text-gradient">evolução</span>
                <br />
                começa aqui
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted">{site.hero.subtitle}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={waLink(site.hero.ctaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnPrimary}
                >
                  <Icon name="whatsapp" className="size-5" />
                  {site.hero.cta}
                </a>
                <a href="#planos" className={btnGhost}>
                  Ver consultoria online
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <Icon name="badge" className="size-4 text-accent" /> {site.registry}
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="pin" className="size-4 text-accent" /> {site.city}
                </li>
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/40 to-accent-2/10 blur-2xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-surface">
                {heroPhoto ? (
                  <Image
                    src={heroPhoto}
                    alt={`${site.fullName}, personal trainer`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 28rem, 90vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(245_179_1/0.25),transparent_60%)]">
                    <span className="font-display text-[9rem] font-bold leading-none text-gradient">
                      JG
                    </span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-20">
                  <p className="font-display text-2xl font-bold uppercase">{site.fullName}</p>
                  <p className="text-sm text-accent">{site.role} · Atleta de fisiculturismo</p>
                </div>
              </div>
            </div>
          </div>

          {/* Números */}
          <div className="relative mx-auto mt-16 max-w-6xl px-4 sm:px-6">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
              {site.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse bg-surface p-6 text-center">
                  <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                  <dd className="whitespace-nowrap font-display text-3xl font-bold text-gradient sm:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="Serviços"
              title="Treino feito para você"
              text="Monto treinos individualizados de acordo com seus objetivos e necessidades, presencialmente ou online."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {site.services.map((s) => (
                <article
                  key={s.title}
                  className="group rounded-2xl border border-line bg-surface p-7 transition hover:-translate-y-1 hover:border-accent/50"
                >
                  <div className="grid size-12 place-items-center rounded-xl border border-line bg-surface-2 text-accent transition group-hover:glow">
                    <Icon name={s.icon} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {site.goals.map((g) => (
                <div
                  key={g.title}
                  className="flex items-center justify-center gap-3 rounded-xl border border-accent/30 bg-accent/5 px-6 py-5"
                >
                  <Icon name={g.icon} className="size-6 text-accent" />
                  <span className="font-display text-xl font-semibold uppercase tracking-wide">
                    {g.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conquistas */}
        <section id="conquistas" className="border-y border-line bg-surface/40 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="Conquistas"
              title="Método que leva ao pódio"
              text="Com minha preparação, meus atletas subiram ao pódio nos principais campeonatos de fisiculturismo do Rio de Janeiro em 2026."
            />
            <div className="mb-8 grid items-center gap-8 rounded-2xl border border-accent/40 bg-surface-2 p-8 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <h3 className="font-display text-2xl font-bold uppercase">{site.season.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{site.season.text}</p>
              </div>
              <ul className="grid grid-cols-5 gap-2 sm:gap-3">
                {site.season.results.map((r, i) => (
                  <li
                    key={r.place}
                    className={`rounded-xl border p-2 text-center sm:p-3 ${
                      i === 0 ? "border-accent bg-accent/10" : "border-line bg-surface"
                    }`}
                  >
                    <span className="block font-display text-2xl font-bold text-gradient sm:text-3xl">
                      {r.count}
                    </span>
                    <span className="block text-xs text-muted">{r.place} lugar</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {site.achievements.map((a) => (
                <article
                  key={a.event}
                  className="relative overflow-hidden rounded-2xl border border-line bg-surface p-7"
                >
                  <Icon
                    name="trophy"
                    className="absolute -right-4 -top-4 size-24 text-accent/10"
                  />
                  <p className="font-display text-3xl font-bold uppercase text-gradient">
                    {a.result}
                  </p>
                  <h3 className="mt-1 font-semibold">{a.event}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{a.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-muted">Destaque na imprensa</p>
              <ul className="mt-4 flex flex-wrap justify-center gap-3">
                {site.press.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Sobre */}
        <section id="sobre" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <SectionTitle eyebrow="Sobre mim" title="Treinador e atleta" align="left" />
              <div className="-mt-6 space-y-4 leading-relaxed text-muted">
                {site.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 border-l-2 border-accent pl-5">
                {site.slogan.map((line) => (
                  <p key={line} className="font-display text-2xl font-bold uppercase">
                    {line}
                  </p>
                ))}
              </div>
              <p className="mt-6 font-display text-lg font-semibold uppercase text-accent">
                {site.mottos.join(" ")}
              </p>
            </div>
            <div className="space-y-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                <Image
                  src="/fotos/sobre.jpg"
                  alt="João Gabriel no laboratório, durante a graduação em Nutrição"
                  fill
                  sizes="(min-width: 1024px) 34rem, 90vw"
                  className="object-cover object-[50%_35%]"
                />
              </div>
            <div className="rounded-2xl border border-line bg-surface p-8">
              <h3 className="font-display text-xl font-semibold uppercase tracking-wide">
                Formação e qualificações
              </h3>
              <ul className="mt-6 space-y-4">
                {site.about.credentials.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </div>
        </section>

        {/* Consultoria / Planos */}
        <section id="planos" className="border-y border-line bg-surface/40 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="Consultoria online"
              title={site.consultoria.headline}
              text={`${site.consultoria.text} Todos os planos incluem:`}
            />
            <ul className="-mt-8 mb-14 flex flex-wrap justify-center gap-x-6 gap-y-3">
              {site.consultoria.includes.map((i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <Icon name="check" className="size-4 text-accent" />
                  {i}
                </li>
              ))}
            </ul>
            <div className="grid gap-6 lg:grid-cols-3">
              {site.consultoria.plans.map((p) => (
                <div
                  key={p.name}
                  className={`relative flex flex-col rounded-2xl border p-8 ${
                    p.featured ? "glow border-accent/60 bg-surface-2" : "border-line bg-surface"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">
                      Melhor investimento
                    </span>
                  )}
                  <h3 className="font-display text-3xl font-bold uppercase">{p.name}</h3>
                  <p className="mt-3 flex-1 text-muted">{p.tagline}</p>
                  <a
                    href={waLink(
                      `Olá, João! Tenho interesse no plano ${p.name} da consultoria online. Pode me passar os valores?`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 rounded-lg px-6 py-3 text-center font-semibold transition ${
                      p.featured
                        ? "bg-accent text-black hover:brightness-110"
                        : "border border-line hover:border-accent/60"
                    }`}
                  >
                    Consultar valores
                  </a>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted">
              Prefere treinar presencialmente em Três Rios?{" "}
              <a
                href={waLink("Olá, João! Tenho interesse no personal presencial.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent hover:underline"
              >
                Fale sobre o personal presencial
              </a>
            </p>
          </div>
        </section>

        {/* Como funciona + depoimento */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="Como funciona" title="Do primeiro contato ao resultado" />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {site.process.map((step, i) => (
                <li key={step.title}>
                  <span className="font-display text-6xl font-bold text-line">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>

            <figure className="mx-auto mt-20 max-w-3xl rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
              <span className="font-display text-6xl leading-none text-accent">“</span>
              <blockquote className="text-xl leading-relaxed sm:text-2xl">
                {site.testimonial.quote}
              </blockquote>
              <figcaption className="mt-6 text-sm text-muted">{site.testimonial.author}</figcaption>
            </figure>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes" />
            <div className="space-y-3">
              {site.faq.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-line bg-surface px-6 py-4 open:border-accent/50"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="text-2xl leading-none text-accent transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-12">
              <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-accent/10 blur-[100px]" />
              <div className="relative grid gap-12 lg:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                    Contato
                  </p>
                  <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
                    Bora pra cima?
                  </h2>
                  <p className="mt-4 text-muted">
                    O resultado só depende de você. Me chame e vamos montar o seu plano.
                  </p>
                  <ul className="mt-8 space-y-4">
                    <li>
                      <a
                        href={waLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 hover:text-accent"
                      >
                        <Icon name="whatsapp" className="size-5 text-accent" />
                        {site.whatsappDisplay}
                      </a>
                    </li>
                    <li>
                      <a
                        href={site.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 hover:text-accent"
                      >
                        <Icon name="instagram" className="size-5 text-accent" />
                        {site.instagramHandle}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <Icon name="clock" className="size-5 text-accent" /> {site.hours}
                    </li>
                    <li className="flex items-center gap-3">
                      <Icon name="pin" className="size-5 text-accent" /> {site.city}
                    </li>
                  </ul>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-sm text-muted sm:flex-row sm:px-6 sm:text-left">
          <p>
            © {new Date().getFullYear()} {site.fullName} · {site.registry}
          </p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-foreground"
          >
            <Icon name="instagram" className="size-4" /> {site.instagramHandle}
          </a>
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl items-center justify-center gap-3 px-4 text-xs text-muted/70 sm:px-6">
          <span>Site desenvolvido por</span>
          <Image
            src="/rubrica.png"
            alt="Rubrica do desenvolvedor"
            width={126}
            height={160}
            unoptimized
            className="h-16 w-auto opacity-70 transition hover:opacity-100"
          />
        </div>
      </footer>

      {/* Botão flutuante de WhatsApp */}
      <a
        href={waLink(site.hero.ctaMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition hover:scale-105"
      >
        <Icon name="whatsapp" className="size-7" />
      </a>
    </>
  );
}
