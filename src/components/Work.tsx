import type { Dict } from "@/content/id";
import { featured, others } from "@/content/projects";
import { vars } from "@/lib/css";
import { SECTION_IDS } from "@/lib/site";
import { DemoVideo } from "./DemoVideo";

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
            <div className="tags">
              {featured.scope.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="rise" style={vars({ "--i": 3 })}>
            <p className="meta-label">{dict.roleLabel}</p>
            <p className="role-title">{dict.roleTitle}</p>
            <div className="tags">
              {dict.roles.map((r) => (
                <span key={r} className="chip">
                  {r}
                </span>
              ))}
            </div>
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
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
