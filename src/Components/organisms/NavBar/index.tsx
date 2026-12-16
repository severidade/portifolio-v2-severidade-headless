// import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  // useEffect(() => {
  //   if (!socialData) return;
  //   console.log("1. Bruto da API (socialData):", socialData);
  //   console.log("2. Campos ACF (socialData.acf):", socialData.acf);
  //   console.log("3. Array final montado (socialLinks):", socialLinks);
  // }, [socialData, socialLinks]);

  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;

      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      // Ignora se o movimento foi mais vertical (scroll) do que horizontal
      if (Math.abs(deltaX) <= Math.abs(deltaY)) return;

      // Arrastou da esquerda para a direita (> 50px) -> abre
      if (deltaX > 10) {
        setMenuOpen(true);
      }

      // Arrastou da direita para a esquerda (< -50px) -> fecha
      if (deltaX < -10) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className={styles.navbar_container}>
      <button
        className={`${styles.menu} ${menuOpen ? styles.open : ""}`}
        aria-label={menuOpen ? "Menu aberto 👀" : "Menu fechado 🙈"}
        title={menuOpen ? "Fechar menu ❌" : "Abrir menu 🍔"}
        onClick={toggleMenu}
      >
        <span className={styles.dot} aria-hidden="true" />
      </button>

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

      <nav
        className={`${styles.menu_options} ${menuOpen ? styles.open : ""}`}
        // onTouchStart={handleTouchStart}
        // onTouchMove={handleTouchMove}
      >
        <button
          className={styles.close_menu}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Menu aberto 👀" : "Menu fechado 🙈"}
          title={menuOpen ? "Fechar menu ❌" : "Abrir menu 🍔"}
        >
          close
        </button>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${styles.nav_item} ${isActive ? styles.active : ""}`
          }
          onClick={toggleMenu}
        >
          Home
        </NavLink>
        <NavLink
          to="/projetos"
          onClick={toggleMenu}
          className={({ isActive }) =>
            `${styles.nav_item} ${isActive ? styles.active : ""}`
          }
        >
          Projetos
        </NavLink>
      </nav>
    </header>
  );
}


// "O botão que controla a abertura e o fechamento do menu precisa alternar as classes CSS de forma dinâmica. Para isso, importei o hook useState do React e criei o estado menuOpen junto com a função atualizadora setMenuOpen, iniciando como false para que o menu comece sempre fechado.

// Em seguida, criei a função toggleMenu, que é disparada no evento onClick do botão. Toda vez que ela executa, chama setMenuOpen(!menuOpen), invertendo o valor booleano atual — se estava false, passa para true, e vice-versa.

// Por fim, no className do botão, combinei uma template string do JavaScript com um operador ternário dentro do JSX: a classe base styles.menu fica sempre aplicada e, logo após o espaço, o ternário avalia menuOpen ? styles.open : "". Quando menuOpen é true, ele adiciona a classe styles.open para ativar a animação; quando é false, retorna uma string vazia."