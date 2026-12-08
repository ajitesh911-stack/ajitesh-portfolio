import { HeroVisual } from "@/components/hero-visual";
import { ProjectBrief } from "@/components/project-brief";
import { ProjectDemo } from "@/components/project-demo";
import { SiteEffects } from "@/components/site-effects";
import { TechSphere } from "@/components/tech-sphere";
import { capabilities, checklist, faqs, foundingOffer, foundingSpotsLeft, packages, projects, reasons, site, skills, steps, strengths } from "@/lib/site";

export default function Home() {
  const founding = foundingOffer.enabled && foundingSpotsLeft() > 0;
  const spotsLeft = foundingSpotsLeft();
  const n = (value: number) => String(founding ? value + 1 : value).padStart(2, "0");
  const visibleFaqs = faqs.filter((item) => founding || !item.founding);

  return (
    <>
      <SiteEffects />
      <header className="nav">
        <a className="logo" href="#top" aria-label={`${site.name} home`}>
          <span>AK</span> {site.name}
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#capabilities">Services</a>
          <a href="#about">About</a>
          {founding && <a href="#founding">Free build</a>}
          <a href="#process">Process</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="button small" href="#contact">Hire me</a>
      </header>

      <main id="top">
        <section className="hero shell">
          <div className="hero-copy">
            {founding ? (
              <a className="status" href="#founding">
                <i aria-hidden="true" /> Founding clients: free builds · {spotsLeft} of {foundingOffer.spotsTotal} spots left
              </a>
            ) : (
              <p className="status"><i aria-hidden="true" /> Available for freelance projects</p>
            )}
            <h1>
              Hi, I’m Ajitesh. <span className="gradient-text">I build web apps in days</span>, not months.
            </h1>
            <p className="lead">
              Full-stack developer for startups and small businesses. I design, build, test and launch websites,
              dashboards, 3D experiences and MVPs — fast, clean and fully yours.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">See my work</a>
              <a className="button secondary" href="#contact">Start a project</a>
            </div>
            <dl className="stats">
              <div><dt>2 days</dt><dd>typical UI or prototype</dd></div>
              <div><dt>3–4 days</dt><dd>typical full-stack MVP</dd></div>
              <div><dt>100%</dt><dd>code ownership for you</dd></div>
            </dl>
          </div>
          <HeroVisual />
          <a className="scroll-cue" href="#work" aria-label="Scroll to work"><span /></a>
        </section>

        <section className="marquee" aria-label="Skills and tools">
          <div className="marquee-track">
            {[...skills, ...skills].map((skill, index) => (
              <span key={index} aria-hidden={index >= skills.length}>{skill}</span>
            ))}
          </div>
        </section>

        <section id="work" className="shell section">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>01</b> Selected work</p>
            <h2>Try them — every demo below is live.</h2>
            <p>
              Concept builds I designed and developed to show what I can deliver for your business. Click, drag and
              play with each one.
            </p>
          </div>
          <div className="projects">
            {projects.map((project, index) => (
              <article className={`project ${index % 2 ? "reverse" : ""}`} key={project.id} data-reveal>
                <div className="project-info">
                  <div className="tags">
                    <span className="tag concept">Concept build</span>
                    <span className="tag">{project.category}</span>
                  </div>
                  <span className="project-number" aria-hidden="true">0{index + 1}</span>
                  <h3>{project.title}</h3>
                  <p>{project.pitch}</p>
                  <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <div className="stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <p className="delivery">⏱ {project.delivery}</p>
                </div>
                <ProjectDemo id={project.id} />
              </article>
            ))}
          </div>
        </section>

        <section id="capabilities" className="shell section">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>02</b> What I build</p>
            <h2>From a single landing page to a full product.</h2>
          </div>
          <div className="bento">
            {capabilities.map((item, index) => (
              <article className="spotlight capability" key={item.title} data-reveal style={{ transitionDelay: `${index * 70}ms` }}>
                <span className="cap-icon" aria-hidden="true">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about section">
          <div className="shell about-grid">
            <div data-reveal>
              <p className="eyebrow"><b>03</b> About me</p>
              <h2>A developer who cares about the result, not just the code.</h2>
              <p className="lead">
                I’m Ajitesh Kumar, a full-stack developer working with React, Next.js, Node.js and modern databases. I
                like turning rough ideas into products people enjoy using — quickly, without cutting corners on quality.
              </p>
              <div className="reasons">
                {reasons.map((reason) => (
                  <article className="spotlight reason" key={reason.title}>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="sphere-wrap" data-reveal>
              <TechSphere items={skills} />
              <p className="visual-caption">My toolkit — move your cursor over it</p>
            </div>
          </div>
        </section>

        <section className="shell strengths" aria-label="Working style">
          {strengths.map((item) => (
            <div key={item.label} data-reveal>
              <strong className="gradient-text">{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </section>

        {founding && (
          <section id="founding" className="shell section">
            <div className="founding spotlight" data-reveal>
              <div className="founding-intro">
                <p className="eyebrow"><b>04</b> {foundingOffer.title} · Round {foundingOffer.round}</p>
                <h2>{foundingOffer.headline}</h2>
                <p>{foundingOffer.summary}</p>
                <div className="spots" aria-label={`${spotsLeft} of ${foundingOffer.spotsTotal} spots left`}>
                  <div className="spots-bar">
                    {Array.from({ length: foundingOffer.spotsTotal }, (_, index) => (
                      <span key={index} className={index < foundingOffer.spotsTaken ? "taken" : ""} />
                    ))}
                  </div>
                  <strong>{spotsLeft} of {foundingOffer.spotsTotal} free spots left</strong>
                </div>
                <a className="button primary" href="#contact">Apply for a free build</a>
              </div>
              <div className="founding-terms">
                <div>
                  <h3>You get, free</h3>
                  <ul className="terms-yes">{foundingOffer.free.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div>
                  <h3>I ask in return</h3>
                  <ul className="terms-ask">{foundingOffer.ask.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div>
                  <h3>Not included</h3>
                  <ul className="terms-no">{foundingOffer.notIncluded.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <p className="fineprint">{foundingOffer.fineprint}</p>
              </div>
            </div>
          </section>
        )}

        <section id="services" className="shell section">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>{n(4)}</b> Packages</p>
            <h2>Clear scope. Fast delivery.</h2>
            <p>
              Timelines are typical for well-defined scopes. Before starting, I confirm what can realistically be delivered.
              {founding && " Founding clients get Launch UI or a small MVP free."}
            </p>
          </div>
          <div className="cards three">
            {packages.map((item, index) => (
              <article
                className={`spotlight package ${item.featured ? "featured" : ""}`}
                key={item.name}
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                {item.featured && <span className="badge">Most popular</span>}
                <p className="timeline">{item.timeline}</p>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <ul>{item.includes.map((line) => <li key={line}>{line}</li>)}</ul>
                <a className={`button ${item.featured ? "primary" : "secondary"}`} href="#contact">Discuss this</a>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="shell section">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>{n(5)}</b> Process</p>
            <h2>How we go from idea to launch.</h2>
          </div>
          <ol className="process">
            {steps.map(([title, text], index) => (
              <li key={title} data-reveal style={{ transitionDelay: `${index * 80}ms` }}>
                <span>{index + 1}</span><h3>{title}</h3><p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="shell section quality">
          <div data-reveal>
            <p className="eyebrow"><b>{n(6)}</b> Every project</p>
            <h2>What you receive</h2>
            <p>Not just a pretty demo — a project you can keep growing.</p>
          </div>
          <ul className="checklist" data-reveal>{checklist.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <section id="faq" className="shell section faq">
          <div className="section-head" data-reveal>
            <p className="eyebrow"><b>{n(7)}</b> FAQ</p>
            <h2>Questions before we start</h2>
          </div>
          <div className="faq-list">
            {visibleFaqs.map((item) => (
              <details key={item.q} data-reveal>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="shell cta-band" data-reveal>
          <div>
            <h2>Have an idea? Let’s ship it this week.</h2>
            <p>
              {founding
                ? `Only ${spotsLeft} free founding-client spots left in this round. Tell me what you need.`
                : "Tell me what you need and I’ll come back with a clear plan, timeline and quote."}
            </p>
          </div>
          <a className="button primary" href="#contact">{founding ? "Claim a free spot" : "Start a project"}</a>
        </section>

        <section id="contact" className="shell section contact">
          <div data-reveal>
            <p className="eyebrow">Contact</p>
            <h2>Let’s build yours.</h2>
            <p>
              {founding
                ? "Apply for a free founding-client build or ask about a paid project. I’ll reply with questions, a realistic timeline and whether it fits the program."
                : "Send a short brief. I’ll reply with questions, a realistic timeline and the best scope for your budget."}
            </p>
            <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <ProjectBrief founding={founding} />
        </section>
      </main>

      <footer className="shell footer">
        <span>© {site.name} · Freelance full-stack developer</span>
        <nav aria-label="Footer">
          <a href="#work">Work</a>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href="#top">Back to top ↑</a>
        </nav>
      </footer>
    </>
  );
}
