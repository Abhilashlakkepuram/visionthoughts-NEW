import Link from "next/link";
import Image from "next/image";
import { services, projects } from "./data";
import { ContactForm } from "./ContactForm";
import { serviceIcons } from "./icons";
import { notFound } from "next/navigation";
export function Editorial({ kind, slug }: { kind: string; slug?: string }) {
  let title = "",
    summary = "",
    eyebrow = "",
    body: React.ReactNode,
    visual = 0;
  if (kind === "services") {
    title = "What do you need to build?";
    summary =
      "Choose a starting point for your website, store or app. Compare what each service covers and where development, marketing and hosting fit together.";
    eyebrow = "01 / CAPABILITIES";
    body = (
      <>
        <div className="service-index">
          {services.map((s, i) => (
            <Link
              href={"/services/" + s.slug}
              className={"service-line " + s.slug}
              key={s.slug}
            >
              <span>0{i + 1}</span>
              <b>{s.name}</b>
              <small>{s.summary}</small>
              <i>↗</i>
            </Link>
          ))}
        </div>
        <section className="proof-strip">
          <h2>Built around real work.</h2>
          {projects.map((p) => (
            <Link href={"/work/" + p.slug} key={p.slug}>
              {p.name} ↗
            </Link>
          ))}
        </section>
      </>
    );
    visual = 1;
  } else if (kind === "service") {
    const s = services.find((x) => x.slug === slug);
    if (!s) return notFound();
    title = s.name + " for your business";
    summary = s.lead;
    eyebrow = "SERVICES / " + s.search.toUpperCase();
    visual = services.indexOf(s);
    const questions = [
      s.question,
      "How do we decide which approach fits?",
      "What information should we prepare before starting?",
      "Who owns the website, accounts and content after launch?",
    ];
    body = (
      <>
        <div className="deliverables">
          <h2>What we work through</h2>
          <ol>
            {s.deliverables.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </div>
        <div className="answer">
          <span>START WITH THE CUSTOMER</span>
          <h2>{s.question}</h2>
          <p>
            We begin with the people who will use the experience and the
            information your team needs to keep it useful. Discovery helps shape
            the scope, decisions and review points for your project. The right
            technology depends on the work that needs to happen. We confirm
            tools, responsibilities, timing and cost before development begins.
          </p>
        </div>
        <section className="related">
          <h2>Related work and services</h2>
          {projects.slice(0, 2).map((p) => (
            <Link href={"/work/" + p.slug} key={p.slug}>
              {p.name} ↗
            </Link>
          ))}
          {services
            .filter((v) => v.slug !== s.slug)
            .slice(0, 2)
            .map((v) => (
              <Link href={"/services/" + v.slug} key={v.slug}>
                {v.name} ↗
              </Link>
            ))}
        </section>
        <section className="faq">
          <h2>Questions to settle</h2>
          {questions.map((q, i) => (
            <details key={q}>
              <summary>
                0{i + 1} {q}
              </summary>
              <p>
                {
                  [
                    "The project starts with the customer task, current material and tools your team already uses.",
                    "We compare what customers need, what the team manages and what has to integrate before recommending a build.",
                    "Bring existing URLs, brand materials, content and a description of where enquiries or orders should go.",
                    "Confirm named account owners, access, content responsibilities and agreed support before launch.",
                  ][i]
                }
              </p>
            </details>
          ))}
        </section>
        <Link className="cta" href="/contact">
          Discuss {s.name.toLowerCase()} ↗
        </Link>
      </>
    );
  } else if (kind === "work") {
    title = "Selected work.";
    summary =
      "Browse a collection launch, explore an interiors website and discover a battle royale landing page. Each project starts with a different customer decision.";
    eyebrow = "02 / SELECTED PROJECTS";
    body = (
      <div className="project-index">
        {projects.map((p, i) => (
          <Link href={"/work/" + p.slug} className="project-row" key={p.slug}>
            <span>
              0{i + 1} / {p.category}
            </span>
            <Image src={p.image} alt="" width={760} height={316} />
            <h2>{p.name} ↗</h2>
            <p>{p.summary}</p>
          </Link>
        ))}
      </div>
    );
  } else if (kind === "project") {
    const p = projects.find((x) => x.slug === slug);
    if (!p) return notFound();
    title = p.name;
    summary = p.summary;
    eyebrow = "SELECTED WORK / " + p.category.toUpperCase();
    body = (
      <>
        <figure className="case-image">
          <Image
            src={p.image}
            alt={"Website screenshot for " + p.name}
            width={1520}
            height={632}
            priority
          />
        </figure>
        <div className="case-story">
          <section>
            <span>01 / THE CHALLENGE</span>
            <h2>{p.challenge}</h2>
          </section>
          <section>
            <span>02 / THE DESIGN DECISION</span>
            <h2>{p.decision}</h2>
          </section>
          <section>
            <span>03 / PROJECT SCOPE</span>
            <p>{p.scope}</p>
          </section>
        </div>
        <a className="cta" href={p.site} target="_blank" rel="noreferrer">
          Visit {p.name} ↗
        </a>
        <p className="review-note">
          Portfolio descriptions and visuals should be confirmed by the project
          owner before publication.
        </p>
        <div className="related">
          {projects
            .filter((v) => v.slug !== p.slug)
            .map((v) => (
              <Link href={"/work/" + v.slug} key={v.slug}>
                {v.name} ↗
              </Link>
            ))}
        </div>
      </>
    );
  } else if (kind === "studio") {
    title = "Meet Vision Thoughts.";
    summary =
      "Based in Kukatpally, Hyderabad, Vision Thoughts brings web design, development and digital marketing together around your customer’s next step.";
    eyebrow = "STUDIO / HYDERABAD";
    visual = 1;
    body = (
      <>
        <div className="studio-ledger">
          {[
            "Understand the customer and the task",
            "Plan the pages and information",
            "Build and connect the experience",
            "Test the journey across devices",
            "Agree the handoff and support",
          ].map((x, i) => (
            <p key={x}>
              <span>0{i + 1} /</span>
              {x}
            </p>
          ))}
        </div>
        <div className="answer">
          <h2>One conversation from the first page to launch.</h2>
          <p>
            Vision Thoughts publishes web design, development, e-commerce,
            mobile app development, digital marketing and hosting services.
            Project scope, tools, dates and ongoing support are agreed for each
            engagement.
          </p>
        </div>
      </>
    );
  } else if (kind === "contact") {
    title = "What are you planning?";
    summary =
      "Tell us what you want people to do, what you already have and where you need help. A short description is enough to begin.";
    eyebrow = "START A PROJECT";
    body = (
      <div className="contact-layout">
        <div>
          <p>
            Share the customer task, current website or idea you are working on.
            Vision Thoughts is based in Kukatpally, Hyderabad.
          </p>
          <p>
            <a href="mailto:vijay@visionthoughts.com">
              vijay@visionthoughts.com ↗
            </a>
            <br />
            <a href="tel:+918309170263">+91 83091 70263 ↗</a>
          </p>
          <p>Monday–Saturday · 9 am–7 pm</p>
        </div>
        <ContactForm />
      </div>
    );
  } else if (kind === "legal") {
    title = slug === "privacy" ? "Privacy Policy" : "Terms of Service";
    summary =
      slug === "privacy"
        ? "How Vision Thoughts handles project enquiries and information shared through its website."
        : "Conditions for using the Vision Thoughts website and its published materials.";
    eyebrow = "INFORMATION / " + (slug || "").toUpperCase();
    body = (
      <div className="legal-copy">
        <p>
          Last reviewed 21 December 2026. This is a review draft. Confirm the
          responsible legal entity, applicable jurisdiction, actual data
          processors and approved terms before publication.
        </p>
        <h2>About this document</h2>
        <p>
          Vision Thoughts is described on its website as a digital agency based
          in Kukatpally, Hyderabad. Use the contact details on the site to ask
          questions about this draft.
        </p>
        {(slug === "privacy"
          ? [
              [
                "Enquiries",
                "Details you enter in a project enquiry are intended to help the studio reply. Do not provide passwords, financial information or other secrets. Confirm the actual form processor, access controls and retention period before collection.",
              ],
              [
                "Contact choices",
                "You may write to vijay@visionthoughts.com to ask how an enquiry is handled. Verify the lawful basis, data rights, response procedures and local legal requirements with the responsible entity.",
              ],
              [
                "Third parties",
                "An external email, hosting or analytics provider may receive information if configured. No processor list is asserted here. Add each real provider and its purpose before launch.",
              ],
              [
                "Security and retention",
                "Confirm practical security controls, retention periods and deletion handling with the site operator.",
              ],
            ]
          : [
              [
                "Use of the site",
                "Use published material for lawful informational purposes. Confirm permission before reproducing client images, logos or third-party materials.",
              ],
              [
                "Project agreements",
                "Service scope, deliverables, charges, timing, intellectual property, revisions and support require a separate written project agreement. Nothing on this website establishes a price or project acceptance.",
              ],
              [
                "External destinations",
                "Client and third-party sites are controlled by their respective operators. Check the destination terms before using them.",
              ],
              [
                "Accuracy and changes",
                "Information can change. Confirm current scope and business details directly before making a commitment.",
              ],
            ]
        ).map(([h, t]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{t}</p>
          </section>
        ))}
      </div>
    );
  } else return notFound();
  return (
    <main id="content" className="editorial">
      <div className={"editorial-hero visual-" + visual}>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lede">{summary}</p>
        {kind !== "legal" && kind !== "work" && (
          <Link className="cta" href="/contact">
            Start a project ↗
          </Link>
        )}
        {kind === "service" ? (
          <svg
            className="service-mark"
            viewBox="0 0 256 256"
            aria-hidden="true"
          >
            <path d={serviceIcons[visual]} />
          </svg>
        ) : (
          <div className="blueprint" aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        )}
        <svg
          className="editorial-line"
          viewBox="0 0 1000 180"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path d="M0 175H400Q520 175 590 65T1000 65" />
        </svg>
      </div>
      <div className="editorial-body">{body}</div>
    </main>
  );
}
