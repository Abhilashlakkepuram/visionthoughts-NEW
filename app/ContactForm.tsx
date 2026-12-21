"use client";
import { useState } from "react";
export function ContactForm() {
  const [status, set] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget,
      fd = new FormData(f);
    if (fd.get("website")) {
      set("Thanks. Your enquiry has been received.");
      return;
    }
    set(
      "Please contact Vijay at vijay@visionthoughts.com to complete your enquiry. Email delivery is not connected yet.",
    );
  }
  return (
    <form className="enquiry" onSubmit={submit}>
      <label>
        Your name
        <input name="name" required minLength={2} autoComplete="name" />
      </label>
      <label>
        Email address
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        What do you need help with?
        <select name="service" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          <option>Web design</option>
          <option>Web development</option>
          <option>E-commerce development</option>
          <option>Mobile app development</option>
          <option>Digital marketing</option>
          <option>Web hosting</option>
          <option>I’m not sure yet</option>
        </select>
      </label>
      <label>
        Tell us about the project
        <textarea name="message" required minLength={20} rows={5} />
      </label>
      <label className="trap" aria-hidden="true">
        Leave blank
        <input tabIndex={-1} name="website" autoComplete="off" />
      </label>
      <label className="consent">
        <input type="checkbox" required />I agree that Vision Thoughts can use
        these details to reply to my enquiry.
      </label>
      <button className="cta">Send project enquiry ↗</button>
      <p role="status" aria-live="polite">
        {status}
      </p>
      <small>
        Prefer email?{" "}
        <a href="mailto:vijay@visionthoughts.com">vijay@visionthoughts.com</a>.
        We do not need passwords or payment details.
      </small>
    </form>
  );
}
