import Link from "next/link";
import { SiteLayout } from "@/components/site/site-layout";

const focusAreas = [
  { number: "01", title: "Services", description: "Confirmed digital services, clearly scoped.", href: "/services" },
  { number: "02", title: "Selected work", description: "Verified client, personal, or concept projects.", href: "/projects" },
  { number: "03", title: "Insights", description: "Practical articles and technical perspectives.", href: "/insights" },
];

export default function HomePage() {
  return (
    <SiteLayout>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" /> JAHANZAIB ABX</p>
          <h1 id="hero-title">Building digital<br />experiences that<br /><span>drive business growth.</span></h1>
          <div className="hero-bottom">
            <p className="hero-description">ABX Digital Solutions creates purposeful digital experiences for businesses and startups. Services and project details will be published only when verified and approved.</p>
            <Link className="hero-cta" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
        <section className="roadmap" aria-labelledby="focus-title">
          <div className="section-heading"><p className="eyebrow">THE PRACTICE</p><h2 id="focus-title">Clear thinking. Useful digital work.</h2></div>
          <div className="planned-list">
            {focusAreas.map((item) => <article className="planned-item" key={item.number}>
              <span className="planned-number">{item.number}</span><h3><Link href={item.href}>{item.title}</Link></h3><p>{item.description}</p><Link className="row-link" href={item.href} aria-label={`Explore ${item.title}`}>↗</Link>
            </article>)}
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
