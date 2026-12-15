// import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getSocialLinks } from "../../../services/api";
import { extrairSocialLinks } from "../../../utils/customFields";
import SocialLink from "../../atoms/SocialLink";
import styles from "./styles.module.css";

const REDES_NAVBAR = [
  { key: "social_linkedin", fallbackName: "Linkedin" },
  { key: "social_github", fallbackName: "GitHub" },
  { key: "social_codepen", fallbackName: "Codepen" },
  { key: "social_behance", fallbackName: "Behance" },
] as const;

export default function NavBar() {
  const { data: socialData } = useQuery({
    queryKey: ["pagina", "social-links"],
    queryFn: getSocialLinks,
  });

  const socialLinks = extrairSocialLinks(socialData, REDES_NAVBAR);
  // useEffect(() => {
  //   if (!socialData) return;
  //   console.log("1. Bruto da API (socialData):", socialData);
  //   console.log("2. Campos ACF (socialData.acf):", socialData.acf);
  //   console.log("3. Array final montado (socialLinks):", socialLinks);
  // }, [socialData, socialLinks]);

  return (
    <header className={styles.navbar_container}>
      {/* <nav
        aria-label="Navegação principal"
        style={{
          display: "flex",
          gap: "2rem",
          justifyContent: "center",
          fontSize: "1.6rem",
        }}
      >
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({
            color: isActive
              ? "var(--color-title-primary)"
              : "var(--color-light-gray)",
            fontWeight: isActive ? 600 : 400,
            textDecoration: "none",
          })}
        >
          Home
        </NavLink>

        <NavLink
          to="/projetos"
          style={({ isActive }) => ({
            color: isActive
              ? "var(--color-title-primary)"
              : "var(--color-light-gray)",
            fontWeight: isActive ? 600 : 400,
            textDecoration: "none",
          })}
        >
          Projetos
        </NavLink>
      </nav> */}

      {/* <ul className="container_social">
          {socialLinks.map((item) => (
            <li key={item.name}>
              <a
                className={item.name.toLowerCase()}
                target="_blank"
                href={item.href}
                rel="noreferrer"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul> */}
      <Link to={"/"} className={styles.logotipo}>
        Marco <span>Severo</span>
      </Link>

      <ul className={styles.container_social}>
        {socialLinks.map((item) => (
          <li key={item.name}>
            {/* Átomo SocialLink: `variant` (navbar ou footer) é opcional e assume "navbar" por padrão */}
            <SocialLink name={item.name} href={item.href} variant="navbar" />
          </li>
        ))}
      </ul>

      <div className={styles.contexto_pais}>Brasil</div>
    </header>
  );
}
