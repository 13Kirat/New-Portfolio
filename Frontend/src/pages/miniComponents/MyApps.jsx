import axios from "axios";
import { lazy, Suspense, useEffect, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import IconCard from "@/components/IconCard";
import { useIsDesktop } from "@/lib/useIsDesktop";
import WebGLGuard, { isWebGLAvailable } from "@/components/three/WebGLGuard";

const AppsConstellation = lazy(() => import("@/components/three/AppsConstellation"));

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

const MyApps = () => {
  const [apps, setApps] = useState([]);
  const isDesktop = useIsDesktop();

  useEffect(() => {
    const getMyApps = async () => {
      const { data } = await axios.get(
        `${BACKEND_URL}/api/v1/softwareapplication/getall`,
        { withCredentials: true }
      );
      setApps(data.softwareApplications);
    };
    getMyApps();
  }, []);

  if (!apps || apps.length === 0) return null;

  const grid = (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {apps.map((element, i) => (
        <Reveal key={element?._id} delay={(i % 10) * 0.03}>
          <IconCard iconUrl={element?.svg?.url} title={element?.name} />
        </Reveal>
      ))}
    </div>
  );

  return (
    <div className="w-full flex flex-col gap-10">
      <SectionHeading kicker="tools of the trade" title="MY" accent="APPS" />

      {isDesktop && isWebGLAvailable() ? (
        <Suspense
          fallback={
            <div className="w-full h-[420px] sm:h-[480px] lg:h-[540px] rounded-2xl border border-border bg-card/30 animate-pulse" />
          }
        >
          <WebGLGuard fallback={grid}>
            <AppsConstellation apps={apps} />
          </WebGLGuard>
        </Suspense>
      ) : (
        grid
      )}
    </div>
  );
};

export default MyApps;
