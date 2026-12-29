"use client";

import { useRequest } from "@/components/request/request-provider";

type OpenGuideButtonProps = {
  children: React.ReactNode;
  className: string;
  label?: string;
};

/** Starts the step-by-step guide to request music. */
export function OpenGuideButton({ children, className, label }: OpenGuideButtonProps) {
  const { guide } = useRequest();

  return (
    <button type="button" aria-label={label} onClick={() => guide.goTo(0)} className={`cursor-pointer ${className}`}>
      {children}
    </button>
  );
}
