import { Fragment } from "react";
import Image from "next/image";
import type { Dict } from "@/content/id";
import { vars } from "@/lib/css";
import { CLOUDCRAFTERS_URL, SECTION_IDS } from "@/lib/site";

export function Hero({ dict }: { dict: Dict["hero"] }) {
  const words = dict.h1.split(" ");

  // The hero only uses CSS animation, so it plays without waiting for JavaScript.
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <p className="status rise-css" style={vars({ "--i": 0 })}>
            <span className="dot" aria-hidden="true" />
            <span>{dict.status}</span>
            <span className="mono">{dict.location}</span>
          </p>
          <h1>
            {words.map((word, i) => (
              <Fragment key={i}>
                <span className="hero-word">
                  <span style={vars({ "--i": i })}>{word}</span>
                </span>
                {i < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h1>
          <p className="tagline rise-css" style={vars({ "--i": 6 })}>
            {dict.tag}
          </p>
          <p className="lead rise-css" style={vars({ "--i": 7 })}>
            {dict.lead}
          </p>
          <div className="cta-row rise-css" style={vars({ "--i": 8 })}>
            <a className="btn btn-accent" href={`#${SECTION_IDS.contact}`}>
              <span>{dict.cta1}</span>
              <svg aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </a>
            <a className="btn btn-ghost" href={`#${SECTION_IDS.work}`}>
              <span>{dict.cta2}</span>
            </a>
          </div>
          <dl className="stats rise-css" style={vars({ "--i": 9 })}>
            <div>
              <dt>{dict.stat1}</dt>
              <dd>20K+</dd>
            </div>
            <div>
              <dt>{dict.stat2}</dt>
              <dd>4</dd>
            </div>
          </dl>
        </div>

        <aside className="hero-side rise-css" style={vars({ "--i": 4 })}>
          <figure className="portrait">
            <Image
              src="/images/atras-shalhan-profile.webp"
              alt={dict.portraitAlt}
              width={720}
              height={720}
              sizes="(max-width: 900px) 340px, 340px"
              preload
            />
          </figure>
          <a className="cc-badge" href={CLOUDCRAFTERS_URL} target="_blank" rel="noopener">
            <span>
              <small>{dict.coFounder}</small>
              CloudCrafters
            </span>
            <svg aria-hidden="true">
              <use href="#i-ext" />
            </svg>
          </a>
        </aside>
      </div>
    </section>
  );
}
