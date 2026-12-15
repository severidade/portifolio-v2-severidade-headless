import type { SocialLinkItem } from "../../../types/wordpressApi";
import styles from "./styles.module.css";

interface SocialLinkProps extends SocialLinkItem {
  variant?: "navbar" | "footer";
}

/**
 * Átomo SocialLink (Atomic Design)
 * Renderiza um link externo para redes sociais com variação de estilo por contexto (`navbar` | `footer`).
 */

export default function SocialLink({ name, href, variant }: SocialLinkProps) {
  const nomeClasse = name.trim().toLowerCase();
  const varianteAtual = variant || "navbar";

  const classes = [styles.link, styles[varianteAtual], styles[nomeClasse]]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={classes}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Abrir perfil no ${name}`}
    >
      {name}
    </a>
  );
}
