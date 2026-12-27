import Link from "next/link";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Work" },
  { href: "/insights", label: "Insights" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="ABX Digital Solutions home">
        <span className="wordmark-mark" aria-hidden="true">A</span>
        <span><strong>ABX</strong><small> DIGITAL SOLUTIONS</small></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        <Link className="nav-contact" href="/contact">Start a project <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
