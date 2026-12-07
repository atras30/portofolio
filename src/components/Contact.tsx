import type { Dict } from "@/content/id";
import { vars } from "@/lib/css";
import { SECTION_IDS, WA_NUMBER } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export function Contact({ dict }: { dict: Dict["contact"] }) {
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(dict.waHello)}`;

  return (
    <section className="block" id={SECTION_IDS.contact} style={{ paddingTop: 0 }}>
      <div className="wrap contact">
        <div className="contact-copy">
          <div className="rise">
            <p className="eyebrow">{dict.eyebrow}</p>
            <h2>{dict.h2}</h2>
          </div>
          <p className="lead rise" style={vars({ "--i": 1 })}>
            {dict.p}
          </p>
          <div className="rise" style={vars({ "--i": 2 })}>
            <a className="btn btn-accent" href={waUrl} target="_blank" rel="noopener">
              <span>{dict.wa}</span>
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
          </div>
          <p className="loc rise" style={vars({ "--i": 3 })}>
            <span className="dot" aria-hidden="true" />
            {dict.location}
          </p>
        </div>
        <div className="rise" style={vars({ "--i": 2 })}>
          <ContactForm dict={dict.form} />
        </div>
      </div>
    </section>
  );
}
