import Image from "next/image";
import type { Dict } from "@/content/id";
import { featured, others, websites } from "@/content/projects";
import { vars } from "@/lib/css";
import { SECTION_IDS } from "@/lib/site";
import { DemoVideo } from "./DemoVideo";

function Chips({ items }: { items: readonly string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t} className="chip">
          {t}
        </span>
      ))}
    </div>
  );
}

export function Work({ dict, moreDict }: { dict: Dict["work"]; moreDict: Dict["more"] }) {
  return (
    <section className="block" id={SECTION_IDS.work} style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="feat-head">
          <div className="rise">
            <p className="eyebrow">{dict.eyebrow}</p>
            <h2>{featured.name}</h2>
          </div>
          <p className="lead rise" style={vars({ "--i": 2 })}>
            {dict.lead}
          </p>
        </div>

        <div className="stage-wrap">
          <DemoVideo src={featured.video} poster={featured.poster} playLabel={dict.play} tag={dict.demoTag} />
        </div>

        <div className="feat-meta">
          <div className="rise" style={vars({ "--i": 1 })}>
            <p className="meta-label">{dict.sector}</p>
            <p>{featured.sector}</p>
          </div>
          <div className="rise" style={vars({ "--i": 2 })}>
            <p className="meta-label">{dict.scope}</p>
            <Chips items={featured.scope} />
          </div>
          <div className="rise" style={vars({ "--i": 3 })}>
            <p className="meta-label">{dict.roleLabel}</p>
            <p className="role-title">{dict.roleTitle}</p>
            <Chips items={dict.roles} />
          </div>
        </div>

        <div className="more">
          <h3 className="rise">{moreDict.heading}</h3>
          <p className="role-note rise">{moreDict.roleNote}</p>
          <div className="rows">
            {others.map((p, i) => (
              <article key={p.key} className="row rise" style={vars({ "--i": i })}>
                <span className="row-no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="row-name">
                  <h4>{p.name}</h4>
                  <span>{p.sector}</span>
                </div>
                <div className="row-desc">
                  <p>{moreDict[p.key]}</p>
                  <Chips items={p.tags} />
                </div>
              </article>
            ))}
          </div>

          <p className="eyebrow rows-label rise">{moreDict.sitesHeading}</p>
          <div className="rows">
            {websites.map((w, i) => (
              <article key={w.key} className="row has-shot rise" style={vars({ "--i": i })}>
                <span className="row-no" aria-hidden="true">
                  {String(others.length + i + 1).padStart(2, "0")}
                </span>
                <div className="row-name">
                  <h4>{w.name}</h4>
                  <span>{w.host}</span>
                </div>
                <div className="row-desc">
                  <p>{moreDict[w.key]}</p>
                  <Chips items={w.tags} />
                  <a className="btn btn-ghost btn-sm" href={w.url} target="_blank" rel="noopener">
                    <span>{moreDict.visit}</span>
                    <svg aria-hidden="true">
                      <use href="#i-ext" />
                    </svg>
                  </a>
                </div>
                {/* the screenshot repeats the button's link, so it stays out of the tab order */}
                <a className="row-shot" href={w.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                  <Image src={w.image} alt="" width={1440} height={900} sizes="(max-width: 900px) 100vw, 200px" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
