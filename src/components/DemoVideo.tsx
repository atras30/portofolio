"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type Props = {
  src: string;
  poster: string;
  playLabel: string;
  tag: string;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function DemoVideo({ src, poster, playLabel, tag }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useReducedMotion();

  // The stage grows from a small rounded card to the full-width frame as it scrolls into view.
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "start 15%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1], { ease: easeOutCubic });
  const radius = useTransform(scrollYProgress, [0, 1], ["44px", "20px"], { ease: easeOutCubic });

  const play = () => {
    setPlaying(true);
    video.current?.play().catch(() => setPlaying(false));
  };

  const onEnded = () => {
    setPlaying(false);
    if (video.current) video.current.currentTime = 0;
  };

  return (
    <motion.div
      ref={stage}
      className={`video${playing ? " playing" : ""}`}
      style={reduceMotion ? undefined : { scale, borderRadius: radius, transformOrigin: "50% 0" }}
    >
      <video ref={video} src={src} poster={poster} preload="metadata" playsInline controls={playing} onEnded={onEnded} />
      <button type="button" className="play" aria-label={playLabel} onClick={play}>
        <span />
      </button>
      <span className="vtag">
        <i className="dot" aria-hidden="true" />
        <span>{tag}</span>
      </span>
    </motion.div>
  );
}
