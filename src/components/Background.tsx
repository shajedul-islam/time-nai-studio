import React from "react";
import {AbsoluteFill} from "remotion";
import {theme} from "../theme";

// Plain cream paper with a very light grain — clean, like the reference style.
export const Background: React.FC = () => (
  <AbsoluteFill style={{background: theme.paper}}>
    <svg width="100%" height="100%" style={{position: "absolute", inset: 0, opacity: 0.05}}>
      <filter id="paper">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed={3} />
      </filter>
      <rect width="100%" height="100%" filter="url(#paper)" />
    </svg>
  </AbsoluteFill>
);
