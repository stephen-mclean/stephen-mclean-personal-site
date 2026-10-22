import Image from "next/image";
import { Reveal } from "./_components/reveal";
import { ThemeToggle } from "./_components/theme-toggle";

const experience = [
  { company: "Tines", role: "Staff Software Engineer", years: "2024 — Now" },
  { company: "Intercom", role: "Senior Product Engineer", years: "2022 — 2024" },
  { company: "Couchbase", role: "Senior Software Engineer", years: "2021 — 2022" },
  { company: "Guidewire", role: "Senior Software Engineer", years: "2015 — 2020" },
];

const recommendations = [
  {
    quote:
      "Not only technically brilliant — he's a skilled communicator and a kind, empathetic collaborator. In an ideal world, we'd all work in teams full of Stephens.",
    name: "John Soutar",
    role: "Software Engineer",
    company: "Tella",
  },
  {
    quote:
      "One of the best engineers I've ever worked with. His attention to detail and the quality of his work are outstanding.",
    name: "Alina Berndt",
    role: "Senior Product Designer",
    company: "Intercom",
  },
  {
    quote:
      "A rare blend of skills — understanding our products deeply, empathising with customers, and handling technical challenges effortlessly.",
    name: "Peter McKenna",
    role: "Principal Product Engineer",
    company: "Intercom",
  },
];

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/stephenmclean93/" },
  { label: "GitHub", href: "https://github.com/stephen-mclean" },
];

const year = new Date().getFullYear();

// 4 columns on phones, 12 on wider screens; 72px columns and 24px gutters sit on the dot grid.
const grid = "grid grid-cols-4 gap-x-6 md:grid-cols-12";

function Section({
  index,
  title,
  wide = false,
  items,
  children,
}: {
  index: string;
  title: string;
  wide?: boolean;
  items?: string;
  children: React.ReactNode;
}) {
  const id = title.toLowerCase().replace(/\s+/g, "-");
  return (
    <Reveal items={items}>
      <section aria-labelledby={id} className={`${grid} gap-y-5`}>
        <h2
          id={id}
          className="label on-paper col-span-4 flex gap-3 justify-self-start md:sticky md:top-8 md:col-span-3 md:self-start"
        >
          <span className="text-ink">{index}</span>
          {title}
        </h2>
        <div className={`col-span-4 min-w-0 ${wide ? "md:col-span-9" : "md:col-span-7"}`}>
          {children}
        </div>
      </section>
    </Reveal>
  );
}

export default function Home() {
  return (
    <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1128px] flex-col gap-12 pt-3 pb-16 pr-[max(1.25rem,env(safe-area-inset-right))] pl-[max(1.25rem,env(safe-area-inset-left))] sm:gap-16 sm:pt-5 sm:pr-[max(2rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-0 xl:pl-0">
      <header className="intro-fade flex items-center justify-between">
        <p className="label on-paper">
          SM / {String(year).slice(2)}
        </p>
        <ThemeToggle />
      </header>

      <div className={`${grid} gap-y-6 md:items-end`}>
        <div className="intro-fade col-span-4 [--delay:120ms] md:col-span-3 md:self-start md:pt-4">
          <Image
            src="/stephen.jpg"
            alt="Stephen McLean"
            width={72}
            height={72}
            loading="eager"
            unoptimized
            className="size-14 object-cover grayscale md:size-[72px]"
          />
        </div>
        <div className="col-span-4 md:col-span-9">
          <h1 className="display flex flex-col text-[clamp(3.5rem,17vw,9.25rem)] leading-[0.92] text-ink">
            <span className="-my-[0.14em] block overflow-hidden py-[0.14em]">
              <span className="intro-rise block">Stephen</span>
            </span>
            <span className="-my-[0.14em] block overflow-hidden py-[0.14em]">
              <span className="intro-rise block [--delay:90ms]">McLean</span>
            </span>
          </h1>
          <p className="label on-paper intro-fade mt-6 inline-block text-balance [--delay:350ms]">
            Staff Software Engineer at Tines · Dublin, Ireland
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-16 pt-4 md:gap-24 md:pt-12">
        <Section index="01" title="Who I am">
          <div className="intro-fade [--delay:500ms]">
            <p className="display text-[clamp(2.25rem,7.5vw,4rem)] leading-[1.08] text-balance">
              I <span className="build-underline">build</span> products.
            </p>
            <p className="on-paper mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">
              I&rsquo;m a product engineer and an expert in React and TypeScript.
            </p>
          </div>
        </Section>

        <Section index="02" title="What I do">
          <div className="on-paper flex max-w-[60ch] flex-col gap-5 text-[1.0625rem] leading-[1.7] text-pretty md:text-lg">
            <p>
              I have been helping companies build products for over a decade. My greatest strength
              is in being able to <strong className="font-semibold">execute on a vision</strong>. I
              work with product teams to take ideas and turn them into reality, quickly.
            </p>
            <p>
              I work fast, but I care about the details along the way. I advocate for making
              products accessible, consistent, and fast.
            </p>
          </div>
        </Section>

        <Section index="03" title="Experience" wide items="li">
          <ol className="on-paper border-t border-rule">
            {experience.map((role) => (
              <li
                key={role.company}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-rule py-4 md:grid-cols-[11ch_minmax(0,1fr)_minmax(0,1.1fr)] md:gap-x-6 md:py-5"
              >
                <span className="display text-2xl leading-tight md:text-[1.75rem]">
                  {role.company}
                </span>
                {/* On phones the years span both lines so they sit centred against company and role. */}
                <span className="row-span-2 font-mono text-[13px] text-faint tabular-nums md:order-first md:row-span-1">
                  {role.years}
                </span>
                <span className="text-muted">{role.role}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section index="04" title="Recommendations" wide items="li">
          {/* Side by side, each card spans a shared quote row and caption row (subgrid), so the captions line up. */}
          <ul className="grid gap-10 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-4">
            {recommendations.map((r) => (
              <li key={r.name} className="lg:row-span-2 lg:grid lg:grid-rows-subgrid">
                <figure className="on-paper flex flex-col gap-4 lg:row-span-2 lg:grid lg:grid-rows-subgrid">
                  <blockquote className="text-[1.0625rem] leading-[1.6] text-pretty">
                    <p>&ldquo;{r.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="label">
                    <span className="block text-ink">{r.name}</span>
                    <span className="block">{r.role}</span>
                    <span className="block">{r.company}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>

        <Section index="05" title="Elsewhere" wide>
          <ul className="flex flex-wrap gap-x-10">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link display inline-block py-1 text-[clamp(1.75rem,6vw,2.25rem)]"
                >
                  {link.label}
                  <span aria-hidden="true" className="ml-1.5 text-[0.7em] text-faint">
                    ↗
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <footer className={`${grid} mt-auto pt-8`}>
        <p className="label on-paper col-span-4 flex flex-wrap gap-x-8 justify-self-start md:col-span-9 md:col-start-4">
          <span>Dublin, Ireland</span>
          <span>53.3498° N, 6.2603° W</span>
          <span>© {year}</span>
        </p>
      </footer>
    </main>
  );
}
