interface Background {
  original: string;
  tinted: string;
  depthMap: string;
}

import racebookLogo from "./react.svg";
import favourite from "./vite.svg";
import card_accent from "./card_accent.png";
import logo from "./logo.png";

import bgOneOriginal from "./backgrounds/bg1/original.png";
import bgOneTinted from "./backgrounds/bg1/tinted.png";
import bgOneDepthMap from "./backgrounds/bg1/depthMap.png";

import bgTwoOriginal from "./backgrounds/bg2/original.png";
import bgTwoTinted from "./backgrounds/bg2/tinted.png";
import bgTwoDepthMap from "./backgrounds/bg2/depthMap.png";

import layerZero from "./wordmark layers/layer0.png";
import layerOne from "./wordmark layers/layer1.png";
import layerTwo from "./wordmark layers/layer2.png";
import layerThree from "./wordmark layers/layer3.png";
import layerFour from "./wordmark layers/layer4.png";
import layerFive from "./wordmark layers/layer5.png";
import layerSix from "./wordmark layers/layer6.png";

export const backgrounds: Background[] = [
  {
    original: bgOneOriginal,
    tinted: bgOneTinted,
    depthMap: bgOneDepthMap,
  },
  {
    original: bgTwoOriginal,
    tinted: bgTwoTinted,
    depthMap: bgTwoDepthMap,
  },
];

export const wordmarkLayers: string[] = [
  layerZero,
  layerOne,
  layerTwo,
  layerThree,
  layerFour,
  layerFive,
  layerSix,
];

export { racebookLogo, favourite, card_accent, logo };
