"use client";

import dynamic from "next/dynamic";

const TankScene = dynamic(
  () => import("@/components/TankScene").then((m) => ({ default: m.TankScene })),
  { ssr: false, loading: () => <div className="w-full h-screen flex items-center justify-center bg-[#F7F9FB] text-[#1F2933]">Loading aquarium...</div> }
);

export default function S1Page() {
  return <TankScene />;
}
