import type { Dict } from "@/content/id";
import { CLOUDCRAFTERS_URL, SITE_NAME } from "@/lib/site";

export function Footer({ dict }: { dict: Dict["footer"] }) {
  return (
    <footer>
      <div className="wrap foot">
        <span>
          © {new Date().getFullYear()} {SITE_NAME}
        </span>
        <a href={CLOUDCRAFTERS_URL} target="_blank" rel="noopener">
          {dict.coFounder}
        </a>
        <a href="#top">{dict.top}</a>
      </div>
    </footer>
  );
}
