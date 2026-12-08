import Bold from "@/components/Bold";
import { certificates, education, experience, profile, projects, skills, smallProjects, type Project, type SmallProject } from "@/data/site";

function ProjectBlock({ p }: { p: Project }) {
  return (
    <article className="project">
      <div className="project-head">
        <div>
          <h3>{p.title}</h3>
          {p.subtitle && <div className="project-sub">{p.subtitle}</div>}
        </div>
        {p.liveUrl || p.codeUrl ? (
          <div className="buttons" style={{ margin: 0 }}>
            {p.liveUrl && <a className="btn small primary" href={p.liveUrl} target="_blank" rel="noopener">Live demo ↗</a>}
            {p.codeUrl && (
              <a className="gh" href={p.codeUrl} target="_blank" rel="noopener" aria-label={`View ${p.title} on GitHub`}>
                <GitHubIcon />
              </a>
            )}
          </div>
        ) : p.meta ? (
          <span className="mono" style={{ color: "var(--faint)" }}>{p.meta}</span>
        ) : null}
      </div>
      <p className="summary">{p.summary}</p>
      <ul className="highlights">
        {p.highlights.map((h) => (
          <li key={h.title}>
            <b>{h.title}</b>
            {h.text}
          </li>
        ))}
      </ul>
      {p.problem && (
        <div className="part">
          <h4>The problem</h4>
          <p>{p.problem}</p>
        </div>
      )}
      <div className="part">
        <h4>{p.builtTitle ?? "What I built"}</h4>
        <ul>
          {p.built.map((b) => (
            <li key={b}>
              <Bold text={b} />
            </li>
          ))}
        </ul>
      </div>
      <div className="part">
        <h4>Stack</h4>
        <ul className="stack">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function GitHubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function SmallCard({ p }: { p: SmallProject }) {
  const gh = p.repo && (
    <a className="gh" href={p.repo} target="_blank" rel="noopener" aria-label={`View ${p.title} on GitHub`}>
      <GitHubIcon />
    </a>
  );
  return (
    <article className="card">
      <div className="card-head">
        <h3>{p.title}</h3>
        {p.date && <span className="card-date">{p.date}</span>}
      </div>
      {(p.course ?? p.badge) && <div className="card-when">{p.course ?? p.badge}</div>}
      <p>{p.summary}</p>
      <ul className="points">
        {p.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <div className="card-foot">
        <ul className="stack">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {gh}
      </div>
    </article>
  );
}

function Heading({ n, title }: { n: string; title: string }) {
  return (
    <h2>
      <span className="n">{n}</span>
      {title}
    </h2>
  );
}

export default function Home() {
  return (
    <main id="top">
      <div className="wrap hero">
        <div>
          <div className="eyebrow">{profile.eyebrow}</div>
          <h1>{profile.greeting}</h1>
          <p>
            <Bold text={profile.bio} />
          </p>
          <div className="buttons">
            <a className="btn primary" href="#projects">See my work</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="avatar">
          {profile.headshot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.headshot} alt={profile.name} />
          ) : (
            <span aria-hidden="true">KW</span>
          )}
        </div>
      </div>

      <section id="projects">
        <div className="wrap">
          <Heading n="01" title="Projects" />
          {projects.map((p) => (
            <ProjectBlock key={p.slug} p={p} />
          ))}
          {smallProjects.length > 0 && (
            <>
              <h3 className="more-title">Other projects</h3>
              <div className="cards">
                {smallProjects.map((p) => (
                  <SmallCard key={p.title} p={p} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section id="experience">
        <div className="wrap">
          <Heading n="02" title="Experience" />
          <div className="jobs">
            {experience.map((j) => (
              <div className="job" key={j.title}>
                <div className="job-top">
                  {j.logo && <img className="job-logo" src={j.logo} alt="" />}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="job-head">
                      <h3>{j.title}</h3>
                      <span className="when">{j.when}</span>
                    </div>
                    {j.org && <div className="org">{j.org}</div>}
                  </div>
                </div>
                <ul>
                  {j.bullets.map((b) => (
                    <li key={b}>
                      <Bold text={b} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education">
        <div className="wrap">
          <Heading n="03" title="Education" />
          {education.map((e) => (
            <div className="edu" key={e.school}>
              <div className="edu-top">
                {e.logo && <img className="edu-logo" src={e.logo} alt={`${e.school} logo`} />}
                <div style={{ flex: 1 }}>
                  <div className="job-head">
                    <h3>{e.school}</h3>
                    {e.when && <span className="when">{e.when}</span>}
                  </div>
                  <div className="org">{e.degree}</div>
                </div>
              </div>
              {e.details && <p className="edu-meta">{e.details}</p>}
              <h4>Relevant coursework</h4>
              <ul className="stack">
                {e.coursework.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
          {certificates.length > 0 && (
            <div className="edu" style={{ marginTop: 32 }}>
              <h4>Certificates</h4>
              <ul>
                {certificates.map((c) => (
                  <li key={c.name}>
                    {c.url ? <a href={c.url} target="_blank" rel="noopener">{c.name}</a> : c.name}
                    <span className="edu-meta"> · {c.issuer}, {c.when}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section id="skills">
        <div className="wrap">
          <Heading n="04" title="Skills" />
          <div className="skills">
            {skills.map((s) => (
              <div className="skill-row" key={s.group}>
                <h3>{s.group}</h3>
                <ul className="stack">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="wrap">
          <Heading n="05" title="Contact" />
          <p>I&apos;m looking for product, data, and software internships in Japan and the US. Feel free to reach out.</p>
          <div className="contact-boxes">
            {[
              { k: "Email", v: profile.email, href: `mailto:${profile.email}`, external: false },
              { k: "GitHub", v: profile.github.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""), href: profile.github, external: true },
              { k: "LinkedIn", v: profile.linkedin.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""), href: profile.linkedin, external: true },
            ].map((c) => (
              <a
                key={c.k}
                className="contact-box"
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener" } : {})}
              >
                <span className="k">{c.k}</span>
                <span className="v">{c.v}</span>
                <span className="go" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
