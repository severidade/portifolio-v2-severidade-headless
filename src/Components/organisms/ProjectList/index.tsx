import type { ProjetoCompleto } from "../../../types/wordpressApi";
import ProjectCard from "../../molecules/ProjectCard";
import styles from "./styles.module.css";

interface ProjectListProps {
  projetos: ProjetoCompleto[];
  variant?: string;
}

export default function ProjectList({
  projetos,
  variant = "projects",
}: ProjectListProps) {
  return (
    <ul
      className={[styles.project_list, styles[variant]]
        .filter(Boolean)
        .join(" ")}
    >
      {projetos.length === 0 ? (
        <li className={styles.project_item_empty}>
          Nenhum projeto publicado encontrado.
        </li>
      ) : (
        projetos.map((projeto) => (
          <ProjectCard key={projeto.id} projeto={projeto} />
        ))
      )}
    </ul>
  );
}
