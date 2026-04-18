import Image from "next/image";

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

const sectionLabel =
  "font-mono text-[11px] uppercase tracking-[0.14em] text-muted";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col px-6 py-10 sm:px-10 sm:py-20">
      <header className="flex items-center gap-4 pb-6 sm:pb-10">
        <Image
          src="/stephen.jpg"
          alt="Stephen McLean"
          width={56}
          height={56}
          priority
          unoptimized
          className="h-14 w-14 rounded-md object-cover"
        />
        <div className={sectionLabel}>
          <span className="block sm:inline">Stephen McLean</span>
          <span className="hidden sm:inline"> &middot; </span>
          <span className="block sm:inline">
            Staff Engineer &middot; Dublin, Ireland
          </span>
        </div>
      </header>

      <div className="flex flex-1 flex-col divide-y divide-ink/10">
        <section className="py-10 sm:py-14">
          <div className="flex flex-col gap-6 sm:gap-8">
            <h1 className="lead text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04] tracking-[-0.015em] text-ink">
              I <span className="highlight">build</span> products
            </h1>
            <p className="max-w-[44ch] text-[20px] leading-[1.45] text-muted">
              I&rsquo;m a product engineer and an expert in React and TypeScript.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-5 py-10 sm:py-14">
          <h2 className={sectionLabel}>What I do</h2>
          <p className="drop-cap max-w-[58ch] text-[17px] leading-[1.65] text-ink">
            I have been helping companies build products for over a decade. My greatest strength is in being able to <b>execute on a vision</b>. I work with product teams to take ideas and turn them into reality, quickly.
          </p>
          <p className="max-w-[58ch] text-[17px] leading-[1.65] text-ink">
            I work fast, but I care about the details along the way. I advocate for making products accessible, consistent, and fast.
          </p>
        </section>

        <section className="flex flex-col gap-5 py-10 sm:py-14">
          <h2 className={sectionLabel}>Experience</h2>
          <ul className="flex flex-col gap-2.5 font-mono text-[13px] leading-[1.55] sm:grid sm:grid-cols-[1fr_auto] sm:gap-x-8 sm:gap-y-2.5">
            {experience.map((role) => (
              <li
                key={role.company}
                className="flex flex-col gap-0.5 sm:contents"
              >
                <span>
                  <span className="text-ink">{role.company}</span>
                  <span className="text-muted"> &middot; {role.role}</span>
                </span>
                <span className="text-muted">{role.years}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-8 py-10 sm:py-14">
          <h2 className={sectionLabel}>Recommendations</h2>
          <ul className="flex flex-col gap-10">
            {recommendations.map((r) => (
              <li key={r.name}>
                <figure className="flex flex-col gap-3">
                  <blockquote className="font-serif text-[22px] leading-[1.4] text-ink">
                    <p>&ldquo;{r.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption
                    className={`${sectionLabel} not-italic`}
                  >
                    {r.name} &middot; {r.role}, {r.company}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-5 py-10 sm:py-14">
          <h2 className={sectionLabel}>Elsewhere</h2>
          <ul className="flex flex-col gap-3 text-[17px] leading-[1.65]">
            <li>
              <a
                className="link"
                href="https://www.linkedin.com/in/stephenmclean93/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className="link"
                href="https://github.com/stephen-mclean"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </section>
      </div>

      <footer className={`${sectionLabel} pt-10`}>
        Dublin, Ireland &middot; 2026
      </footer>
    </main>
  );
}
