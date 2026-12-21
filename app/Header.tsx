import Link from "next/link";
import { services } from "./data";

function ServiceLinks() {
  return (
    <>
      <Link href="/services">All services</Link>
      {services.map((service) => (
        <Link key={service.slug} href={"/services/" + service.slug}>
          {service.name}
        </Link>
      ))}
    </>
  );
}

export function Header() {
  return (
    <header className="site-head">
      <Link href="/" aria-label="Vision Thoughts home">
        <img
          src="/wordmark.svg"
          width="1000"
          height="78"
          alt="Vision Thoughts"
        />
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/">Home</Link>
        <i aria-hidden>/</i>
        <Link href="/studio">About Us</Link>
        <i aria-hidden>/</i>
        <details className="services-menu">
          <summary>
            Services
            <span className="chevron" aria-hidden="true" />
          </summary>
          <div className="services-dropdown">
            <ServiceLinks />
          </div>
        </details>
        <i aria-hidden>/</i>
        <Link href="/contact">Contact Us</Link>
      </nav>
      <Link className="cta" href="/contact">
        Start a project <span aria-hidden>↗</span>
      </Link>
      <details className="mobile-menu">
        <summary>
          Menu <span className="menu-icon" aria-hidden="true" />
        </summary>
        <nav aria-label="Mobile navigation">
          <Link className="cta" href="/contact">
            Start a project
          </Link>
          <Link href="/">Home</Link>
          <Link href="/studio">About Us</Link>
          <details>
            <summary>
              Services
              <span className="chevron" aria-hidden="true" />
            </summary>
            <div className="mobile-service-links">
              <ServiceLinks />
            </div>
          </details>
          <Link href="/contact">Contact Us</Link>
        </nav>
      </details>
    </header>
  );
}
