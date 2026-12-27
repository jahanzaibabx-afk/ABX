import Link from "next/link";

const COPYRIGHT_YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>© {COPYRIGHT_YEAR} ABX Digital Solutions</span>
      <nav aria-label="Footer navigation">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <span>Jahanzaib ABX</span>
    </footer>
  );
}
