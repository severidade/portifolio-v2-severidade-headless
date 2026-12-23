import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import { getProjetos } from "../services/api";
import { atualizarMetaTag } from "../utils/seo";
import ProjectList from "../Components/organisms/ProjectList";

export default function Projects() {
  const {
    data: projetos = [],
    isLoading: carregando,
    error,
  } = useQuery({
    queryKey: ["projetos"],
    queryFn: getProjetos,
  });

  const erro = error instanceof Error ? error.message : null;

  useEffect(() => {
    document.title = "Projetos — Marco Severo";
    atualizarMetaTag("name", "description", "Projetos de Marco Severo");
    atualizarMetaTag("property", "og:type", "website");
    atualizarMetaTag("property", "og:title", "Projetos — Marco Severo");
    atualizarMetaTag("property", "og:description", "Projetos de Marco Severo");
    atualizarMetaTag("property", "og:url", window.location.href);
    atualizarMetaTag("property", "og:image", "");
    atualizarMetaTag("name", "twitter:image", "");
  }, []);

  const { pathname } = useLocation(); // retorna "/projetos"
  const pageSlug = pathname.replace(/^\//, ""); // transforma em "projetos"

  useEffect(() => {
    console.log("pega o endereço:", pathname);
    console.log("remove a :", pageSlug);
  }, [pathname, pageSlug]);

  return (
    <section className="project_list_container">
      <div className="projects_content">
        {carregando && <p className="subtitle">Carregando projetos...</p>}

        {erro && (
          <p className="subtitle" style={{ color: "#ff6b6b" }}>
            {erro}
          </p>
        )}

        {!carregando && !erro && (
          <ProjectList projetos={projetos} variant={pageSlug} />
        )}
      </div>
    </section>
  );
}