"use client";

import dynamic from "next/dynamic";

// three.js and react-three-fiber only load when the case study needs them.
export const LazyIsolationScene = dynamic(() => import("@/components/case/isolation-scene"), {
  ssr: false,
  loading: () => <div className="aspect-[4/3] w-full" aria-hidden />,
});
