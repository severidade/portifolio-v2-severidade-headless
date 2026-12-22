import type { ProjetoCompleto } from "../../../types/wordpressApi";
import ProjectCard from "../../molecules/ProjectCard";
import styles from "./styles.module.css";

interface ProjectListProps {
  projetos: ProjetoCompleto[];
}

export default function ProjectList({ projetos }: ProjectListProps) {
  return (
    <ul className={styles.project_list_content}>
      {projetos.length === 0 ? (
        <li className="project_item_empty">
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
