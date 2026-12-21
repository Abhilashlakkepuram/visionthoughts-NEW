import Engine from "./Engine";
import { Finish, Footer } from "./Finish";
import "./chapters.css";
export default function Home() {
  return (
    <>
      <a className="skip" href="#intro">
        Skip to content
      </a>
      <main id="intro">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://visionthoughts.com/#organization",
                  name: "Vision Thoughts",
                  url: "https://visionthoughts.com/",
                  email: "vijay@visionthoughts.com",
                  telephone: "+918309170263",
                },
                {
                  "@type": "WebSite",
                  name: "Vision Thoughts",
                  url: "https://visionthoughts.com/",
                  publisher: {
                    "@id": "https://visionthoughts.com/#organization",
                  },
                },
              ],
            }),
          }}
        />
        <div className="track">
          <section className="hero" aria-labelledby="heading">
            <h1 id="heading">
              Ideas take
              <br />
              shape.
            </h1>
            <Engine />
            <div className="intro">
              <p>
                Vision Thoughts designs websites, builds applications and
                supports digital marketing from Hyderabad.
              </p>
              <a href="#work">
                Explore our work <span aria-hidden>â†—</span>
              </a>
            </div>
            <div className="scroll">
              <b />
              Scroll to explore
              <svg viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden>
                <path
                  d="M0 35 H240 C266 35 275 6 303 6 H800"
                  stroke="currentColor"
                  fill="none"
                />
              </svg>
            </div>
          </section>
        </div>
        <Finish />
      </main>
      <Footer />
    </>
  );
}
