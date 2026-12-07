import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import type { Lang } from "@/lib/site";

// Runs before first paint: marks JS as available (enables reveal animations) and applies the saved theme.
// If the page never becomes interactive, the "js" class is dropped so content is never left hidden.
const bootScript = `(function(){var r=document.documentElement;r.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')r.dataset.theme=t}catch(e){}setTimeout(function(){if(!r.dataset.ready)r.classList.remove('js')},6000)})()`;

export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      {/* App Router root layouts may render <head>; the rule below targets the pages router */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className={fontVariables}>{children}</body>
    </html>
  );
}
