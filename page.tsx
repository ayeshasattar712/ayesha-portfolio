import { EDUCATION, EXPERIENCE, LANGUAGES, PROFILE, PROJECTS, SKILL_GROUPS, SOCIALS, type ProjectLink } from "@/lib/content";

function SocialIcon({ name }: { name: string }) {
  const common = { viewBox: "0 0 24 24", className: "h-6 w-6", fill: "currentColor", "aria-hidden": true as const };
  if (name === "GitHub") {
    return (
      <svg {...common}>
        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.89c.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.42-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg {...common}>
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.23 0Z" />
      </svg>
    );
  }
  if (name === "Instagram") {
    return (
      <svg {...common}>
        <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.92 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.52.01-4.76.07-2.18.1-3.2 1.14-3.3 3.3-.06 1.24-.07 1.61-.07 4.67s.01 3.43.07 4.67c.1 2.16 1.12 3.2 3.3 3.3 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c2.18-.1 3.2-1.14 3.3-3.3.06-1.24.07-1.61.07-4.67s-.01-3.43-.07-4.67c-.1-2.16-1.12-3.2-3.3-3.3-1.24-.06-1.61-.07-4.76-.07Zm0 3.07a4.97 4.97 0 1 1 0 9.94 4.97 4.97 0 0 1 0-9.94Zm0 1.8a3.17 3.17 0 1 0 0 6.34 3.17 3.17 0 0 0 0-6.34Zm5.16-.98a1.16 1.16 0 1 1-2.32 0 1.16 1.16 0 0 1 2.32 0Z" />
      </svg>
    );
  }
  if (name === "Facebook") {
    return (
      <svg {...common}>
        <path d="M22.68 0H1.32C.59 0 0 .59 0 1.32v21.36C0 23.41.59 24 1.32 24h11.5v-9.29H9.69V11.1h3.13V8.41c0-3.1 1.89-4.79 4.66-4.79 1.32 0 2.46.1 2.79.14v3.24h-1.92c-1.5 0-1.8.72-1.8 1.76v2.31h3.59l-.47 3.61h-3.12V24h6.12c.73 0 1.32-.59 1.32-1.32V1.32C24 .59 23.41 0 22.68 0Z" />
      </svg>
    );
  }
  return null;
}

function ProjectButtons({ links }: { links: readonly ProjectLink[] }) {
  if (links.length === 0) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div id="top">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">Portfolio · 3+ years</p>
          <h1 className="mt-4 font-serif text-6xl leading-[0.95] tracking-tight sm:text-7xl">{PROFILE.name}</h1>
          <p className="mt-4 text-xl text-teal">{PROFILE.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            I build responsive, API-driven web applications and practical AI features. Freelance delivery since 2023,
            plus a full-stack internship in Lahore, covers authentication, admin tools, e-commerce, and real-time data.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#work" className="inline-flex items-center justify-center rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white">
              Selected work
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center rounded-full border border-line bg-card px-5 py-3 text-sm font-semibold"
            >
              {PROFILE.email}
            </a>
          </div>
          <dl className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gold">Based in</dt>
              <dd className="mt-1 text-sm leading-6">{PROFILE.location}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gold">Working since</dt>
              <dd className="mt-1 text-sm leading-6">2023, freelance and internship</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gold">Focus</dt>
              <dd className="mt-1 text-sm leading-6">MERN, Next.js, and applied AI</dd>
            </div>
          </dl>
        </div>
        <figure className="justify-self-center lg:justify-self-end">
          <img
            src="/assets/profile-pic.png"
            alt="Portrait of Ayesha Sattar"
            width={320}
            height={320}
            className="h-72 w-72 max-h-[320px] max-w-[320px] rounded-full object-cover object-[center_30%] sm:h-80 sm:w-80"
          />
          <figcaption className="mt-4 text-center text-sm text-muted">Available for full-stack and AI roles</figcaption>
        </figure>
      </section>

      <section id="experience" className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Experience</p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight">Three years and counting</h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted">
            Independent client work from 2023 through today, alongside a 2024–2025 internship building MERN products in a sprint team.
          </p>
          <ol className="mt-10 space-y-6">
            {EXPERIENCE.map((job) => (
              <li key={job.title} className="grid gap-4 rounded-3xl border border-line bg-paper p-6 md:grid-cols-[180px_1fr]">
                <p className="text-sm font-semibold text-teal">{job.period}</p>
                <div>
                  <h3 className="font-serif text-2xl">{job.title}</h3>
                  <p className="mt-1 text-sm text-muted">{job.place}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-ink/80">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-gold" aria-hidden="true">–</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Projects</p>
        <h2 className="mt-2 font-serif text-4xl tracking-tight">Selected work</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article key={project.name} className="flex flex-col rounded-3xl border border-line bg-card p-6">
              <h3 className="font-serif text-2xl">{project.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal">
                    {item}
                  </li>
                ))}
              </ul>
              <ProjectButtons links={project.links} />
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Machine learning work includes classification with SVM, decision trees, and KNN, plus CNNs and RNNs on image and text data.
        </p>
      </section>

      <section id="languages" className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Languages</p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight">What I work in</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-paper p-6">
              <h3 className="font-serif text-2xl">Programming</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {LANGUAGES.programming.map((language) => (
                  <li key={language} className="rounded-full bg-teal px-3 py-1.5 text-sm font-semibold text-white">
                    {language}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-paper p-6">
              <h3 className="font-serif text-2xl">Spoken</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {LANGUAGES.spoken.map((language) => (
                  <li key={language} className="rounded-full bg-teal px-3 py-1.5 text-sm font-semibold text-white">
                    {language}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="rounded-3xl border border-line p-5">
                <h3 className="font-semibold">{group.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Education</p>
        <h2 className="mt-2 font-serif text-4xl tracking-tight">Study and training</h2>
        <ul className="mt-8 divide-y divide-line rounded-3xl border border-line bg-card">
          {EDUCATION.map((item) => (
            <li key={item.title} className="grid gap-2 p-6 sm:grid-cols-[140px_1fr_auto] sm:items-center">
              <p className="text-sm font-semibold text-teal">{item.period}</p>
              <div>
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="text-sm text-muted">{item.place}</p>
              </div>
              <p className="text-sm font-semibold text-gold">{item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="social" className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Social</p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight">Social links</h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted">Profiles you can open directly. Each one leaves this site in a new tab.</p>
          <ul className="mt-10 grid grid-cols-2 gap-4">
            {SOCIALS.map((link) => (
              <li key={link.name} className="min-w-0">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full items-center gap-4 rounded-3xl border border-line bg-paper p-6 transition-colors duration-200 hover:border-teal"
                >
                  <span className="text-teal">
                    <SocialIcon name={link.name} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-2xl">{link.name}</span>
                    <span className="mt-1 block break-all text-sm text-muted">{link.href.replace(/^https:\/\/(www\.)?/, "")}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="bg-teal text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-soft">Contact</p>
            <h2 className="mt-2 font-serif text-5xl tracking-tight">Let&apos;s build something solid.</h2>
            <p className="mt-4 max-w-md leading-7 text-teal-soft">
              For a full-stack role, an AI feature, or a product from idea to deployment.
            </p>
          </div>
          <ul className="space-y-3 text-lg">
            <li>
              <a className="underline" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
            </li>
            <li>
              <a className="underline" href={PROFILE.phoneHref}>
                {PROFILE.phone}
              </a>
            </li>
            <li className="flex flex-wrap gap-2">
              {SOCIALS.map((link) => (
                <a
                  key={link.name}
                  className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-teal"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.name}
                </a>
              ))}
            </li>
            <li className="text-teal-soft">{PROFILE.location}</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
