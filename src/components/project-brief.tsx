"use client";

import { FormEvent, useState } from "react";
import { buildBrief, type BriefData } from "@/lib/brief";
import { site } from "@/lib/site";
import styles from "./project-brief.module.css";

const projectTypes = ["Launch UI (2 days)", "Full-stack MVP (3–4 days)", "Fix & Improve", "Not sure yet"];
const foundingType = "Founding client — free build";

type Status = "idle" | "sending" | "sent" | "error";

export function ProjectBrief({ founding = false }: { founding?: boolean }) {
  const types = founding ? [foundingType, ...projectTypes] : projectTypes;
  const [type, setType] = useState(types[founding ? 0 : 1]);
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as BriefData & { website?: string };
    setBrief(buildBrief(values));
    setCopied(false);
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(result.error || "Could not send right now.");
      setStatus("sent");
      form.reset();
      setType(types[founding ? 0 : 1]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send right now.");
      setStatus("error");
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(brief)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <div className={styles.grid}>
        <label>
          Your name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          Business or startup
          <input name="business" autoComplete="organization" />
        </label>
        <label>
          Ideal deadline
          <input name="deadline" placeholder="e.g. next Friday" />
        </label>
      </div>
      <label>
        Project type
        <select name="type" value={type} onChange={(event) => setType(event.target.value)}>
          {types.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label>
        What should we build?
        <textarea
          name="details"
          required
          minLength={20}
          rows={5}
          placeholder="Who will use it, the main screens, the data you need and any examples you like."
        />
      </label>
      {type === foundingType && (
        <label className={styles.consent}>
          <input type="checkbox" name="consent" value="Yes" required />
          <span>
            I’m happy to give an honest testimonial, let you show the project as a case study and join a 15-minute
            feedback call after launch. I’ll cover any third-party costs such as a domain.
          </span>
        </label>
      )}
      <input className={styles.honeypot} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className={styles.actions}>
        <button className="button primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Email my brief"}
        </button>
        {site.whatsapp ? (
          <a className="button secondary" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        ) : (
          <span className={styles.note}>WhatsApp coming soon</span>
        )}
      </div>
      <div aria-live="polite">
        {status === "sent" && (
          <p className={styles.success}>Thanks! Your brief has been sent. I&apos;ll get back to you by email shortly.</p>
        )}
        {status === "error" && (
          <div className={styles.fallback}>
            <p>
              {error} You can <a href={mailto}>send it from your email app</a> or copy it to {site.email}.
            </p>
            <button className="button secondary" type="button" onClick={copy}>{copied ? "Copied" : "Copy brief"}</button>
          </div>
        )}
      </div>
    </form>
  );
}
