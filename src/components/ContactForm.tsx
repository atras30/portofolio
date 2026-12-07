"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { Dict } from "@/content/id";
import { WA_NUMBER } from "@/lib/site";

type Errors = { name?: string; msg?: string };

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

// Validates the form, then opens WhatsApp with the message already written.
export function ContactForm({ dict }: { dict: Dict["contact"]["form"] }) {
  const uid = useId();
  const nameInput = useRef<HTMLInputElement>(null);
  const msgInput = useRef<HTMLTextAreaElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [waLink, setWaLink] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const contact = String(data.get("contact") ?? "").trim();
    const type = String(data.get("type") ?? "");
    const msg = String(data.get("msg") ?? "").trim();

    const next: Errors = {
      name: name ? undefined : dict.errName,
      msg: msg.length < 10 ? dict.errMsg : undefined,
    };
    setErrors(next);
    setWaLink(null);
    if (next.name || next.msg) {
      (next.name ? nameInput : msgInput).current?.focus();
      return;
    }

    let text = fill(dict.waMsg, { name, type, msg });
    if (contact) text += "\n" + fill(dict.waContact, { contact });
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    setWaLink(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor={`${uid}-name`}>{dict.name}</label>
        <input
          ref={nameInput}
          id={`${uid}-name`}
          name="name"
          type="text"
          autoComplete="name"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={`${uid}-name-err`}
          onChange={() => errors.name && setErrors((p) => ({ ...p, name: undefined }))}
        />
        <p className="err" id={`${uid}-name-err`} aria-live="polite">
          {errors.name}
        </p>
      </div>
      <div className="field">
        <label htmlFor={`${uid}-contact`}>{dict.contact}</label>
        <input id={`${uid}-contact`} name="contact" type="text" autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor={`${uid}-type`}>{dict.type}</label>
        <select id={`${uid}-type`} name="type">
          {dict.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${uid}-msg`}>{dict.msg}</label>
        <textarea
          ref={msgInput}
          id={`${uid}-msg`}
          name="msg"
          aria-invalid={errors.msg ? true : undefined}
          aria-describedby={`${uid}-msg-err`}
          onChange={() => errors.msg && setErrors((p) => ({ ...p, msg: undefined }))}
        />
        <p className="err" id={`${uid}-msg-err`} aria-live="polite">
          {errors.msg}
        </p>
      </div>
      <button type="submit" className="btn btn-accent" style={{ justifySelf: "start" }}>
        <span>{dict.send}</span>
        <svg aria-hidden="true">
          <use href="#i-arrow" />
        </svg>
      </button>
      <p className="note" role="status" aria-live="polite">
        {waLink ? (
          <>
            {dict.opening}{" "}
            <a href={waLink} target="_blank" rel="noopener">
              {dict.openLink}
            </a>
          </>
        ) : null}
      </p>
    </form>
  );
}
