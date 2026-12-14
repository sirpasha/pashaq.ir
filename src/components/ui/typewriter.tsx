"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  words: string[];
  className?: string;
};

export function Typewriter({ words, className }: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0]);
      return;
    }

    const word = words[index % words.length];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((n) => n + 1);
      return;
    } else {
      timer = setTimeout(
        () => {
          setText(
            deleting
              ? word.slice(0, Math.max(0, text.length - 1))
              : word.slice(0, text.length + 1),
          );
        },
        deleting ? 35 : 85,
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <span className={className}>
      {text}
      <span aria-hidden className="ms-0.5 inline-block animate-pulse text-accent">
        ▍
      </span>
    </span>
  );
}
