import type { ReactNode } from "react";

interface RetroButtonProps {
  href: string;
  children: ReactNode;
}

export default function RetroButton({ href, children }: RetroButtonProps) {
  return (
    <a href={href} className="retro-button">
      {children}
    </a>
  );
}
