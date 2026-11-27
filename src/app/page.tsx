import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";

function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="font-mono text-sm text-accent">{`// ${eyebrow}`}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-muted">{text}</p>}
    </div>
  );
}

export default function Home() {
  const waLink = `https://wa.me/${site.whatsapp}`;

  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-xs text-muted">
              <span className="size-2 animate-pulse rounded-full bg-accent" />
              {site.hero.badge}
            </span>
            <h1 className="mt-8 text-4xl font-bold tracking-tight sm:text-6xl">
              {site.hero.title}{" "}
              <span className="text-gradient">{site.hero.highlight}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
              {site.hero.subtitle}
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#contato"
                className="glow inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-black transition hover:brightness-110"
              >
                {site.hero.primaryCta}
                <Icon name="arrow" className="size-5" />
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center rounded-lg border border-line bg-surface px-6 py-3 font-semibold transition hover:border-accent/60"
              >
                {site.hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Números */}
          <div className="relative mx-auto mt-20 max-w-5xl px-4 sm:px-6">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {site.stats.map((s) => (
                <div key={s.label} className="bg-surface p-6 text-center">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-mono text-3xl font-bold text-gradient">{s.value}</dd>
                  <dd className="mt-1 text-sm text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="serviços"
              title="O que podemos fazer por você"
              text="Soluções completas para colocar seu negócio no digital e fazê-lo crescer."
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
          </div>
        </section>

        {/* Processo */}
        <section id="processo" className="border-y border-line bg-surface/40 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="processo"
              title="Como trabalhamos"
              text="Um caminho simples e transparente, do primeiro contato ao lançamento."
            />
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {site.process.map((step, i) => (
                <li key={step.title} className="relative">
                  <span className="font-mono text-5xl font-bold text-line">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Planos */}
        <section id="planos" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle
              eyebrow="planos"
              title="Investimento"
              text="Valores claros para começar. Precisa de algo diferente? Fazemos sob medida."
            />
            <div className="grid gap-6 lg:grid-cols-3">
              {site.plans.map((p) => (
                <div
                  key={p.name}
                  className={`relative flex flex-col rounded-2xl border p-8 ${
                    p.featured
                      ? "glow border-accent/60 bg-surface-2"
                      : "border-line bg-surface"
                  }`}
                >
                  {p.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-black">
                      Mais escolhido
                    </span>
                  )}
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-4 text-4xl font-bold tracking-tight">{p.price}</p>
                  <p className="text-sm text-muted">{p.note}</p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contato"
                    className={`mt-8 rounded-lg px-6 py-3 text-center font-semibold transition ${
                      p.featured
                        ? "bg-accent text-black hover:brightness-110"
                        : "border border-line hover:border-accent/60"
                    }`}
                  >
                    Quero este
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section className="border-y border-line bg-surface/40 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionTitle eyebrow="depoimentos" title="Quem já trabalhou com a gente" />
            <div className="grid gap-6 md:grid-cols-3">
              {site.testimonials.map((t) => (
                <figure key={t.name} className="rounded-2xl border border-line bg-surface p-7">
                  <blockquote className="leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-semibold text-black">
                      {t.name[0]}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{t.name}</span>
                      <span className="block text-xs text-muted">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SectionTitle eyebrow="faq" title="Perguntas frequentes" />
            <div className="space-y-3">
              {site.faq.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-line bg-surface px-6 py-4 open:border-accent/50"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="font-mono text-xl text-accent transition group-open:rotate-45">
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
              <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-accent-2/15 blur-[100px]" />
              <div className="relative grid gap-12 lg:grid-cols-2">
                <div>
                  <p className="font-mono text-sm text-accent">{"// contato"}</p>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                    Vamos tirar seu projeto do papel?
                  </h2>
                  <p className="mt-4 text-muted">
                    Conte o que você precisa e receba uma proposta sem compromisso em até
                    24 horas.
                  </p>
                  <ul className="mt-8 space-y-4">
                    <li>
                      <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent">
                        <Icon name="whatsapp" className="size-5 text-accent" /> WhatsApp
                      </a>
                    </li>
                    <li>
                      <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-accent">
                        <Icon name="mail" className="size-5 text-accent" /> {site.email}
                      </a>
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
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Instagram
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Botão flutuante de WhatsApp */}
      <a
        href={waLink}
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
