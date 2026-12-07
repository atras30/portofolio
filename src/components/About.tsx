import type { Dict } from "@/content/id";
import { vars } from "@/lib/css";
import { CLOUDCRAFTERS_URL, SECTION_IDS } from "@/lib/site";

export function About({ about, cc }: { about: Dict["about"]; cc: Dict["cc"] }) {
  return (
    <section className="block" id={SECTION_IDS.about} style={{ paddingTop: 0 }}>
      <div className="wrap about">
        <div className="about-text rise">
          <p className="eyebrow">{about.eyebrow}</p>
          <p className="about-body">{about.p}</p>
        </div>
        <div className="cc rise" style={vars({ "--i": 2 })}>
          <div className="cc-head">
            <span className="cc-logo" role="img" aria-label={cc.logoLabel}>
              <svg aria-hidden="true" focusable="false" viewBox="8 48 220 140" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="cc-rose" x1="24" x2="137" y1="58" y2="174" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FF4F9A" />
                    <stop offset="1" stopColor="#F04B91" />
                  </linearGradient>
                  <linearGradient id="cc-orchid" x1="100" x2="211" y1="56" y2="178" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#C34BFF" />
                    <stop offset="1" stopColor="#7C3AED" />
                  </linearGradient>
                  <mask id="cc-cut" x="0" y="0" width="240" height="240" maskUnits="userSpaceOnUse">
                    <path d="M0 0H240V240H0Z" fill="white" />
                    <path
                      d="M115 128C119 145 126 153 143 158C126 163 119 171 115 188C111 171 104 163 87 158C104 153 111 145 115 128Z"
                      fill="black"
                    />
                  </mask>
                </defs>
                <g mask="url(#cc-cut)">
                  <path
                    d="M132.6 82.7A65 65 0 1 0 132.6 153.3L110.7 139.2A39 39 0 1 1 110.7 96.8Z"
                    fill="url(#cc-rose)"
                  />
                  <path
                    d="M212.7 94.7A65 65 0 1 0 212.7 141.3L188.4 132A39 39 0 1 1 188.4 104Z"
                    fill="url(#cc-orchid)"
                  />
                </g>
                <path
                  d="M115 133C119 147 125 154 139 158C125 162 119 169 115 183C111 169 105 162 91 158C105 154 111 147 115 133Z"
                  fill="#F0D078"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="mono">{cc.eyebrow}</span>
          </div>
          <h3>CloudCrafters</h3>
          <p>{cc.p}</p>
          <a className="btn btn-accent" href={CLOUDCRAFTERS_URL} target="_blank" rel="noopener">
            <span>{cc.btn}</span>
            <svg aria-hidden="true">
              <use href="#i-ext" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
