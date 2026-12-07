import type { Dict } from "@/content/id";
import { serviceLayout } from "@/content/projects";
import { vars } from "@/lib/css";
import { SECTION_IDS } from "@/lib/site";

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
              <article key={key} className="tile rise" style={vars({ "--span": span, "--i": i })}>
                <span className="tile-tag">{item.tag}</span>
                <h3>{item.hook}</h3>
                <p>{item.desc}</p>
                {key === "pay" ? (
                  <div className="vis" aria-hidden="true">
                    <div className="inv">
                      <span>INV-0142</span>
                      <b>Rp 125.000</b>
                      <span className="chip ok">{dict.paid}</span>
                    </div>
                  </div>
                ) : null}
                {key === "pos" ? (
                  <div className="vis" aria-hidden="true">
                    <ul className="rcpt">
                      <li>
                        <span>Kopi susu x2</span>
                        <b>36.000</b>
                      </li>
                      <li>
                        <span>Roti bakar x1</span>
                        <b>18.000</b>
                      </li>
                      <li className="tot">
                        <span>Total</span>
                        <b>54.000</b>
                      </li>
                    </ul>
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
