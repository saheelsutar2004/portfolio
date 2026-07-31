"use client";

import React, { useState, useEffect } from "react";

const CHARS = "!<>-_\\/[]{}—=+*^?#________";

export default function ScrambleText({
  text,
  speed = 40,
  delay = 0,
  className = "",
  as: Component = "span",
}) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    let timeoutId;
    let intervalId;

    const runScramble = () => {
      let iteration = 0;
      const maxIterations = text.length * 3;

      intervalId = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((letter, index) => {
              // Preserve spaces
              if (letter === " ") return letter;
              // Once iteration passes a certain point, reveal the actual letter
              if (index < iteration / 3) {
                return text[index];
              }
              // Otherwise, show a random character
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("")
        );

        if (iteration >= maxIterations) {
          clearInterval(intervalId);
          setDisplayText(text);
        }

        iteration += 1;
      }, speed);
    };

    if (delay > 0) {
      timeoutId = setTimeout(runScramble, delay);
    } else {
      runScramble();
    }

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, delay]);

  return <Component className={className}>{displayText}</Component>;
}
