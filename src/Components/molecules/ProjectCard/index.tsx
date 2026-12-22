import { Link } from "react-router-dom";
import type { ProjetoCompleto } from "../../../types/wordpressApi";
import { extrairUrlImagem, getAvatar } from "../../../utils/customFields";
import styles from "./styles.module.css";

interface ProjectCardProps {
  projeto: ProjetoCompleto;
}

export default function ProjectCard({ projeto }: ProjectCardProps) {
  const rotaProjeto = projeto.slug || String(projeto.id);
  const avatarOriginal = extrairUrlImagem(projeto.acf?.imagem_avatar);
  const avatarThumb = getAvatar(projeto.acf?.imagem_avatar, "medium_large");

  return (
    <li key={projeto.id} className={styles.project_item}>
      <div className={styles.container_project_avatar}>
        {avatarThumb ? (
          <img
            className={styles.avatar_project}
            src={avatarThumb}
            alt={projeto.title.rendered}
            onError={(e) => {
              if (avatarOriginal && e.currentTarget.src !== avatarOriginal) {
                e.currentTarget.src = avatarOriginal;
              }
            }}
          />
        ) : (
          <span
            style={{ fontSize: "2.8rem", lineHeight: 1 }}
            aria-hidden="true"
          >
            😊
          </span>
        )}
      </div>

      <div className="project_content">
        <h3 className={styles.project_title}>
          <Link
            to={`/projetos/${rotaProjeto}`}
            // nao remover essa classe
            className={styles.project_card_link}
            dangerouslySetInnerHTML={{
              __html: projeto.title.rendered,
            }}
          />
        </h3>
        {projeto.acf?.resumo ? (
          <p className="project_description">{projeto.acf.resumo}</p>
        ) : (
          <p className="project_description_alert">
            ⚠️ Administrador: lembre-se de preencher o campo Resumo deste
            projeto no WordPress.
          </p>
        )}

        <span className={styles.project_cta} aria-hidden="true">
          Ver projeto →
        </span>
      </div>
    </li>
  );
}
