import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Link href="/" className="foot-mark">
          VISION THOUGHTS
        </Link>
        <p>
          Kukatpally, Hyderabad
          <br />
          Monday–Saturday · 9 am–7 pm
        </p>
      </div>
      <div>
        <Link href="mailto:vijay@visionthoughts.com">
          vijay@visionthoughts.com
        </Link>
        <Link href="tel:+918309170263">+91 83091 70263</Link>
      </div>
      <div>
        <Link href="/work">Work</Link>
        <Link href="/services">Services</Link>
        <Link href="/studio">Studio</Link>
      </div>
      <div className="legal">
        <small>© {new Date().getFullYear()} Vision Thoughts</small>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/">Home ↑</Link>
      </div>
    </footer>
  );
}
