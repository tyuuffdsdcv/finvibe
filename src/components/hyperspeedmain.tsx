"use client";

import Hyperspeed from "./hyperspeed";
import { hyperspeedPresets } from "./presets";

export default function HyperSpeedMain() {
  return <Hyperspeed effectOptions={hyperspeedPresets.one} />;
}
