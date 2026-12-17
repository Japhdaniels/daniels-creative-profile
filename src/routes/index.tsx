import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Code2 } from "lucide-react";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Daniel — Front-end Developer & UI Designer" },
      { name: "description", content: "Daniel, développeur front-end en devenir, passionné par le développement web, le design UI/UX et l’intelligence artificielle." },
      { property: "og:title", content: "Daniel — Front-end Developer & UI Designer" },
      { property: "og:description", content: "Je transforme des idées en expériences web modernes, intuitives et élégantes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="portfolio">
      <section className="hero" aria-labelledby="hero-title">
        <div className="ambient ambient-blue" aria-hidden="true" />
        <div className="ambient ambient-violet" aria-hidden="true" />
        <div className="orbital-lines" aria-hidden="true"><span /><span /><span /></div>

        <div className="hero-topline" aria-hidden="true">
          <span className="topline-label"><Code2 size={19} strokeWidth={1.5} /> Développement & design</span>
          <span className="portfolio-label">Portfolio personnel <span className="tiny-star">✳</span></span>
        </div>

        <div className="hero-content">
          <div className="availability"><span className="availability-dot" />Disponible pour apprendre et collaborer</div>
          <p className="intro">Bonjour, moi c’est <span>Daniel.</span></p>
          <h1 id="hero-title">Front-end Developer<br /><span className="gradient-title">& UI Designer</span><span className="title-dot">.</span></h1>
          <p className="hero-description">Je transforme des idées en expériences web modernes, intuitives et élégantes. Passionné par le développement web, le design UI/UX et les nouvelles possibilités offertes par l'intelligence artificielle.</p>
          <div className="hero-actions">
            <button className="project-button" type="button" disabled title="Aucun lien vers les projets pour le moment." aria-describedby="project-link-note">Voir mes projets <ArrowUpRight size={19} strokeWidth={1.7} /></button>
            <span id="project-link-note" className="sr-only">Aucun lien vers les projets pour le moment.</span>
            <p className="skills">HTML <span>·</span> CSS <span>·</span> JavaScript <span>·</span> UI/UX</p>
          </div>
        </div>

        <div className="hero-bottomline" aria-hidden="true"><span className="bottom-line" /><Code2 size={17} strokeWidth={1.3} /><span className="bottom-line" /></div>
      </section>
    </main>
  );
}
