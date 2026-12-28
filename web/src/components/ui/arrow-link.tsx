import Link from "next/link";
import type { ReactNode } from "react";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function ArrowLink({ href, children, className = "" }: ArrowLinkProps) {
  const external = href.startsWith("http");
  const content = (
    <>
      {children}
      <span aria-hidden="true" className="arrow">
        <span>{external ? "↗" : "→"}</span>
        <span>{external ? "↗" : "→"}</span>
      </span>
    </>
  );
  const classes = `arrow-link ${className}`;

  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={classes}>
      {content}
      <span className="sr-only"> (membuka tab baru)</span>
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
