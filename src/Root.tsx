import React from "react";
import {Composition} from "remotion";
import {Short} from "./Short";
import {FPS, HEIGHT, SessionProps, WIDTH} from "./types";
import {buildTimeline} from "./timeline";
import sample from "../series/cs/episodes/001-binary-bulbs/scene.json";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Short"
    component={Short}
    width={WIDTH}
    height={HEIGHT}
    fps={FPS}
    durationInFrames={FPS * 10}
    defaultProps={{...(sample as unknown as SessionProps), faceSrc: null}}
    calculateMetadata={({props}) => ({
      durationInFrames: Math.max(1, Math.ceil(buildTimeline(props).total * FPS)),
    })}
  />
);
