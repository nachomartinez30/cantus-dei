"use client";

import { useRequest } from "@/components/request/request-provider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type WhatsAppLinkProps = {
  children: React.ReactNode;
  className?: string;
  /** Adds what the visitor prepared in the guide; otherwise the message is only the greeting. */
  withRequest?: boolean;
};

export function WhatsAppLink({ className, children, withRequest = false }: WhatsAppLinkProps) {
  const { selection, schedule, location } = useRequest();

  return (
    <a
      href={buildWhatsAppUrl(withRequest ? { selection, schedule, location } : undefined)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
