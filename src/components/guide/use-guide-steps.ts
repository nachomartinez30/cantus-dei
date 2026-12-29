import { useEffect, useRef, useState } from "react";

type GuidePosition = { step: number; direction: 1 | -1 };

/**
 * Position in the guide. Each step is an entry in the browser history, so that
 * the back button of the phone returns one step instead of leaving the site.
 */
export function useGuideSteps() {
  const [position, setPosition] = useState<GuidePosition | null>(null);
  /** History entries that the guide has added and must remove when it closes. */
  const depth = useRef(0);

  useEffect(() => {
    function handlePopState(event: PopStateEvent) {
      // Zero when the guide is closed: entries left by a reload must not open it.
      if (depth.current === 0) return;
      const entry = event.state?.guide as { step: number; depth: number } | undefined;
      depth.current = entry?.depth ?? 0;
      setPosition((current) =>
        entry ? { step: entry.step, direction: entry.step < (current?.step ?? 0) ? -1 : 1 } : null,
      );
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function goTo(step: number) {
    depth.current += 1;
    window.history.pushState({ guide: { step, depth: depth.current } }, "");
    setPosition({ step, direction: step < (position?.step ?? 0) ? -1 : 1 });
  }

  function close() {
    if (depth.current === 0) return;
    const entries = depth.current;
    depth.current = 0;
    setPosition(null);
    window.history.go(-entries);
  }

  return { position, goTo, close };
}
