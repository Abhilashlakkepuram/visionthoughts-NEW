import { Chapters } from "./Chapters";
export function Finish() {
  return (
    <>
      <Chapters />
      <section
        id="contact"
        className="chapter close"
        aria-labelledby="invitation"
      >
        <div>
          <h2 id="invitation">
            Your next idea
            <br />
            starts here.
          </h2>
          <p>What should someone be able to do when your project goes live?</p>
        </div>
        <a
          className="cta"
          href="mailto:vijay@visionthoughts.com?subject=New%20project"
        >
          Start a project ↗
        </a>
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden>
          <path
            d="M0 194 H270 C600 194 545 10 720 10 H1000"
            fill="none"
            stroke="white"
          />
          <circle cx="720" cy="10" r="4" fill="white" />
        </svg>
      </section>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div>
        <a href="#intro">
          <img
            alt="Vision Thoughts home"
            src="/wordmark.svg"
            width="230"
            height="18"
          />
        </a>
        <p>
          Kukatpally, Hyderabad
          <br />
          Monday – Saturday · 9 am – 7 pm
        </p>
      </div>
      <div>
        <a href="mailto:vijay@visionthoughts.com">vijay@visionthoughts.com</a>
        <a href="tel:+918309170263">+91 83091 70263</a>
      </div>
      <div>
        <a href="#work">Work</a>
        <a href="#services">Services</a>
        <a href="#studio">Studio</a>
      </div>
      <div className="legal">
        <small>© {new Date().getFullYear()} Vision Thoughts</small>
        <a href="https://visionthoughts.com/privacyandpolicy.html">Privacy</a>
        <a href="https://visionthoughts.com/termsandservice.html">Terms</a>
        <a href="#intro">Back to top ↑</a>
      </div>
    </footer>
  );
}
