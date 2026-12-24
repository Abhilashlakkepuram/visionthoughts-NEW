"use client";
import { useState, useRef, useEffect } from "react";
const work = [
  [
    "GAL WAR CC",
    "A landing page introducing a battle royale game to players.",
    "galwarcc",
    "https://www.galwarcc.in/",
    2,
  ],
  [
    "Kiran Interiors",
    "Explore residential and commercial interiors.",
    "kiran-interiors",
    "https://kiraninteriorworks.in/",
    1,
  ],
  [
    "Sharadha Collections",
    "A launch page for a traditional saree collection.",
    "sharadha-collections",
    "https://sharadhacollections.com/",
    0,
  ],
] as const;
export const offerings = [
  ["Web design", "Plan the pages customers need to find their way around."],
  ["Web development", "Custom websites, content management and integrations."],
  ["E-commerce", "Connect product discovery, payment and order handling."],
  ["Mobile apps", "Decide which customer tasks belong on a phone."],
  ["Digital marketing", "Connect search and campaigns to calls and enquiries."],
  ["Hosting", "Clarify who manages updates, backups and recovery."],
];
const steps = [
  [
    "Discover",
    "What should visitors do? We start with your customers, their questions and the action that matters most to your business.",
  ],
  [
    "Design",
    "Which screens support that task? We map the journey and work through the key pages with you before building.",
  ],
  [
    "Build",
    "How will information move? We connect the interface to the tools your team uses to manage content and enquiries.",
  ],
  [
    "Test",
    "What needs checking? We follow the journey across devices, including keyboard navigation and form errors.",
  ],
  [
    "Launch",
    "Who takes over? We agree on publishing, account access and the support you need after release.",
  ],
];
export function Chapters() {
  const [current, set] = useState(0),
    [service, select] = useState(1),
    [reverse, back] = useState(false);
  const start = useRef([0, 0]);
  function change(i: number, rev = false) {
    back(rev);
    set((i + work.length) % work.length);
  }
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("seen");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".chapter").forEach((el) => observer.observe(el));
    const menu = document.querySelector("header details") as HTMLDetailsElement;
    const close = () => (menu.open = false);
    menu.querySelector("nav")?.addEventListener("click", close);
    const focus = () => {
      if (!menu.contains(document.activeElement)) close();
    };
    document.addEventListener("focusin", focus);
    return () => {
      observer.disconnect();
      menu.querySelector("nav")?.removeEventListener("click", close);
      document.removeEventListener("focusin", focus);
    };
  }, []);
  return (
    <>
      <section
        id="work"
        className={
          "chapter work theme" + work[current][4] + (reverse ? " reverse" : "")
        }
        aria-label="Selected work"
        aria-roledescription="carousel"
        onTouchStart={(e) => {
          const t = e.touches[0];
          start.current = [t.clientX, t.clientY];
        }}
        onTouchEnd={(e) => {
          const t = e.changedTouches[0],
            dx = t.clientX - start.current[0];
          if (
            Math.abs(dx) >
            Math.max(55, Math.abs(t.clientY - start.current[1]) * 1.6)
          )
            change(current - Math.sign(dx), dx > 0);
        }}
      >
        {work.map(([name, , image, url, theme], i) => (
          <div
            key={name}
            className={"stage " + (current === i ? "show" : "")}
            aria-hidden={current !== i}
          >
            <img
              className="setting"
              loading="lazy"
              alt=""
              src={"/setting" + theme + ".webp"}
            />
            <a className="device" tabIndex={current === i ? 0 : -1} href={url}>
              <img
                loading="lazy"
                alt={"View " + name + " website"}
                src={"/" + image + ".jpg"}
              />
            </a>
          </div>
        ))}
        <h2>
          Selected
          <br />
          work.
        </h2>
        <div className="index">
          {work.map(([name], i) => (
            <button
              key={name}
              aria-pressed={current === i}
              onClick={() => change(i, i < current)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="project">
          <div aria-live="polite" aria-atomic="true">
            <h3>
              <a href={work[current][3]}>{work[current][0]} ↗</a>
            </h3>
            <p>{work[current][1]}</p>
          </div>
          <div className="controls">
            <button
              aria-label="Previous project"
              onClick={() => change(current - 1, true)}
            >
              ←
            </button>
            <span>0{current + 1} / 03</span>
            <button
              aria-label="Next project"
              onClick={() => change(current + 1)}
            >
              →
            </button>
          </div>
        </div>
        <div className="work-list">
          {work.map(([name, desc, , url]) => (
            <p key={name}>
              <a href={url}>{name}</a> — {desc}
            </p>
          ))}
        </div>
      </section>
      <section
        className="chapter services"
        id="services"
        aria-labelledby="capabilities"
      >
        <svg
          className="thread"
          viewBox="0 0 1000 150"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M730 0 Q680 65 490 92 T350 150"
            fill="none"
            stroke="currentColor"
          />
          <circle cx="490" cy="92" r="4" fill="currentColor" />
        </svg>
        <h2 id="capabilities">
          Every detail,
          <br />
          engineered.
        </h2>
        <div id="machine" aria-hidden="true" data-selected={service}>
          <img src="/services.webp" loading="lazy" alt="" />
        </div>
        <div className="service-copy" aria-live="polite">
          {offerings.map(([title, desc], i) => (
            <div key={title} hidden={i !== service}>
              <h3>{title}</h3>
              <p>{desc}</p>
              <a
                href={
                  "mailto:vijay@visionthoughts.com?subject=" +
                  encodeURIComponent(title + " project")
                }
              >
                Discuss {title.toLowerCase()} ↗
              </a>
            </div>
          ))}
        </div>
        <div className="choices" role="group" aria-label="Explore services">
          {offerings.map(([title], i) => (
            <button
              key={title}
              aria-pressed={service === i}
              onClick={() => {
                select(i);
                window.dispatchEvent(
                  new CustomEvent("select-service", { detail: i }),
                );
              }}
            >
              {title}
            </button>
          ))}
        </div>
      </section>
      <section
        id="studio"
        className="chapter studio"
        aria-labelledby="studio-title"
      >
        <div>
          <h2 id="studio-title">How we work.</h2>
          <p>
            From our studio in Hyderabad, we bring design, development and
            digital marketing together around one question. What should your
            customer be able to do next?
          </p>
          <a href="https://visionthoughts.com/aboutus.html">
            Meet the studio ↗
          </a>
        </div>
        <div className="sequence">
          {steps.map(([title, answer], i) => (
            <details key={title} open={i === 0}>
              <summary>
                <span>0{i + 1}</span>
                {title}
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
