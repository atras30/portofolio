import type { Dict } from "@/content/id";
import { serviceLayout } from "@/content/projects";
import { vars } from "@/lib/css";
import { SECTION_IDS } from "@/lib/site";

// Where each scattered source starts in the web-app tile animation (labels come from the dictionary).
const flowPos = [
  { "--x": "16%", "--y": "28%", "--r": "-6deg" },
  { "--x": "80%", "--y": "22%", "--r": "5deg" },
  { "--x": "22%", "--y": "76%", "--r": "4deg" },
  { "--x": "76%", "--y": "78%", "--r": "-5deg" },
] as const;

export function Services({ dict }: { dict: Dict["services"] }) {
  return (
    <section className="block" id={SECTION_IDS.services}>
      <div className="wrap">
        <div className="head wide rise">
          <p className="eyebrow">{dict.eyebrow}</p>
          <h2>{dict.h2}</h2>
        </div>
        <div className="bento">
          {serviceLayout.map(({ key, span }, i) => {
            const item = dict.items[key];
            return (
              <article key={key} className={`tile rise${key === "web" ? " tile-split" : ""}`} style={vars({ "--span": span, "--i": i })}>
                <span className="tile-tag">{item.tag}</span>
                <h3>{item.hook}</h3>
                <p>{item.desc}</p>
                {key === "web" ? (
                  <div className="vis" aria-hidden="true">
                    {/* scattered sources gather into one dashboard; plays once when the tile reveals */}
                    <div className="flow">
                      {dict.flow.map((label, i) => (
                        <span key={label} className="src" style={vars({ ...flowPos[i], "--d": i })}>
                          {label}
                        </span>
                      ))}
                      <div className="dash">
                        <div className="dash-top">
                          <i />
                          <i />
                          <i />
                          <span>Dashboard</span>
                        </div>
                        <div className="dash-row">
                          <span className="kpi">
                            Order
                            <b>24</b>
                          </span>
                          <span className="kpi">
                            {dict.paid}
                            <b>21</b>
                          </span>
                        </div>
                        <div className="bars">
                          {["38%", "56%", "44%", "72%", "62%", "90%"].map((h, k) => (
                            <i key={k} style={vars({ "--h": h, "--k": k })} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
