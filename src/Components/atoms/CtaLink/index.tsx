import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";

interface CtaLinkProps {
  to: string;
  children: ReactNode; //passa o texto dentro da tag como prop
  variant?: "primary" | "outline";
}

export default function CtaLink({
  to,
  children,
  variant = "primary", // Se você não passar nada, usa "outline"
}: CtaLinkProps) {
  const classes = [styles.cta_link, styles[variant]].filter(Boolean).join(" ");

  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  );
}
