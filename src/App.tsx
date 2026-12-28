import { useMemo, useState } from "react";
import { CopyButton } from "./components/CopyButton";
import { Cursor } from "./components/Cursor";
import { ResumeLink } from "./components/ResumeLink";
import { SectionHeading } from "./components/SectionHeading";
import { content, mentionsSkill, searchText } from "./content";
import { usePortfolioMotion } from "./hooks/usePortfolioMotion";

function matchClass(haystack: string, skill: string | null, kind: "card" | "group"): string {
  if (!skill) return "";
  const hit = mentionsSkill(haystack, skill);
  if (hit) return " is-match";
  return kind === "card" ? " is-dim" : "";
}

function stackTags(stack: string): string[] {
  return stack.split(",").map((item) => item.trim()).filter(Boolean);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  usePortfolioMotion(true);

  const experienceSearch = useMemo(
    () => content.experience.items.map((item) => searchText([item.title, item.org, item.stack, ...item.bullets])),
    []
  );
  const workSearch = useMemo(
    () => content.work.items.map((item) => searchText([item.title, item.summary, ...item.tags])),
    []
  );
  const skillSearch = useMemo(
    () => content.skills.groups.map((group) => searchText([group.label, ...group.items])),
    []
  );

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div>
      <Cursor />
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" onClick={closeMenu} aria-label={content.person.name}>
            A·S
          </a>
          <nav className={menuOpen ? "site-nav is-open" : "site-nav"} id="primary-nav" aria-label="Primary">
            {content.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <div className="header-actions">
            <ResumeLink className="btn btn-primary" />
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-inner">
            <p className="hero-role reveal">{content.person.eyebrow}</p>
            <h1 className="reveal">
              <span>{content.person.firstName}</span>
              <em>{content.person.lastName}</em>
            </h1>
            <p className="hero-headline reveal">{content.hero.headline}</p>
            <p className="lede reveal">{content.hero.lede}</p>
            <ul className="hero-proof reveal">
              {content.hero.proof.map((item) => (
                <li key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
            <div className="hero-actions reveal">
              <a className="btn btn-primary" href="#work">
                See the work
              </a>
              <a className="btn btn-secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <p className="scroll-cue reveal">Scroll to explore</p>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="section-inner about-grid">
            <div>
              <SectionHeading
                id="about-heading"
                kicker={content.about.kicker}
                heading={content.about.heading}
                accent={content.about.headingAccent}
              />
              <div className="reveal">
                {content.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="stat-grid reveal">
                {content.about.stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <aside className="profile-card reveal">
              <p className="profile-card-kicker">{content.about.cardKicker}</p>
              <h3>{content.about.cardTitle}</h3>
              <p className="org">{content.about.cardOrg}</p>
              <ul>
                {content.about.cardPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-heading">
          <div className="section-inner">
            <SectionHeading
              id="skills-heading"
              kicker={content.skills.kicker}
              heading={content.skills.heading}
              accent={content.skills.headingAccent}
            />
            <p className="skill-hint reveal">{content.skills.intro}</p>
            <div className="skill-groups">
              {content.skills.groups.map((group, index) => (
                <div
                  key={group.label}
                  className={`skill-group reveal${matchClass(skillSearch[index], activeSkill, "group")}`}
                  style={{ ["--delay" as string]: `${index * 60}ms` }}
                  data-search={skillSearch[index]}
                >
                  <h3>{group.label}</h3>
                  <ul className="chips">
                    {group.items.map((item) => {
                      const selected = activeSkill === item;
                      return (
                        <li key={item}>
                          <button
                            className={selected ? "chip is-active" : "chip"}
                            type="button"
                            aria-pressed={selected}
                            data-skill={item}
                            onClick={() => setActiveSkill((current) => (current === item ? null : item))}
                          >
                            {item}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-heading">
          <div className="section-inner">
            <SectionHeading
              id="experience-heading"
              kicker={content.experience.kicker}
              heading={content.experience.heading}
              accent={content.experience.headingAccent}
            />
            <p className="section-intro reveal">{content.experience.intro}</p>
            <div className="timeline">
              {content.experience.items.map((item, index) => (
                <article
                  key={item.title}
                  className={`role-card reveal${matchClass(experienceSearch[index], activeSkill, "card")}`}
                  style={{ ["--delay" as string]: `${index * 80}ms` }}
                  data-search={experienceSearch[index]}
                >
                  <p className="when">{item.when}</p>
                  <h3>{item.title}</h3>
                  <p className="org">{item.org}</p>
                  <ul className="bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <ul className="tag-row">
                    {stackTags(item.stack).map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-heading">
          <div className="section-inner">
            <SectionHeading
              id="work-heading"
              kicker={content.work.kicker}
              heading={content.work.heading}
              accent={content.work.headingAccent}
            />
            <p className="section-intro reveal">{content.work.intro}</p>
            <div className="work-grid">
              {content.work.items.map((item, index) => (
                <article
                  key={item.id}
                  className={`project-card reveal${matchClass(workSearch[index], activeSkill, "card")}`}
                  id={item.id}
                  style={{ ["--delay" as string]: `${index * 70}ms` }}
                  data-search={workSearch[index]}
                >
                  <div className="project-copy">
                    <p className="project-index">{String(index + 1).padStart(2, "0")}</p>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    <ul className="tag-row">
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="education" aria-labelledby="education-heading">
          <div className="section-inner">
            <SectionHeading
              id="education-heading"
              kicker={content.education.kicker}
              heading={content.education.heading}
              accent={content.education.headingAccent}
            />
            <div className="timeline">
              {content.education.items.map((item) => (
                <article key={item.title} className="role-card reveal">
                  <p className="when">{item.when}</p>
                  <h3>{item.title}</h3>
                  <p className="org">{item.org}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="achievements" aria-labelledby="achievements-heading">
          <div className="section-inner">
            <SectionHeading
              id="achievements-heading"
              kicker={content.achievements.kicker}
              heading={content.achievements.heading}
              accent={content.achievements.headingAccent}
            />
            <ul className="achievement-list">
              {content.achievements.items.map((item, index) => (
                <li key={item} className="reveal" style={{ ["--delay" as string]: `${index * 70}ms` }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="section-inner">
            <SectionHeading
              id="contact-heading"
              kicker={content.contact.kicker}
              heading={content.contact.heading}
              accent={content.contact.headingAccent}
            />
            <p className="section-intro reveal">{content.contact.intro}</p>
            <div className="contact-list">
              {content.contact.fields.map((field, index) => {
                const external = field.href?.startsWith("http") ?? false;
                return (
                  <div
                    key={field.id}
                    className="contact-item reveal"
                    style={{ ["--delay" as string]: `${index * 50}ms` }}
                  >
                    <strong>{field.label}</strong>
                    <div className="contact-side">
                      {field.href ? (
                        <a
                          className="contact-value"
                          href={field.href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                        >
                          {field.value}
                        </a>
                      ) : (
                        <span className="contact-value">{field.value}</span>
                      )}
                      {field.id === "email" || field.id === "phone" ? <CopyButton value={field.value} /> : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" id="resume" aria-labelledby="resume-heading">
          <div className="section-inner reveal">
            <h2 id="resume-heading">{content.resume.heading}</h2>
            <div className="resume-panel">
              <p>{content.resume.note}</p>
              <ResumeLink className="btn btn-primary" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>{content.person.name}</p>
          <p>{content.meta.footerNote}</p>
          <p className="back-top">
            <a href="#top">Back to top</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
