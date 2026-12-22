import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPaginaBySlug, getProjetos } from "../services/api";
import { atualizarMetaTag } from "../utils/seo";
import ProjectList from "../Components/organisms/ProjectList";

export default function Home() {
  const {
    data: homeData,
    isLoading: carregando,
    error,
  } = useQuery({
    queryKey: ["pagina", "home"],
    queryFn: () => getPaginaBySlug("home"),
  });

  // Busca Todos os projetos
  const { data: projetos = [] } = useQuery({
    queryKey: ["projetos"],
    queryFn: getProjetos,
  });

  // Filtra apenas os projetos com "Destacar na Home" marcado no WordPress
  const projetosDestaque = projetos.filter(
    (projeto) => projeto.acf?.destacar_na_home === true
  );

  const erro = error instanceof Error ? error.message : null;

  useEffect(() => {
    document.title = "Marco Severo — Portfólio";
    atualizarMetaTag("name", "description", "Portfólio de Marco Severo");
    atualizarMetaTag("property", "og:type", "website");
    atualizarMetaTag("property", "og:title", "Marco Severo — Portfólio");
    atualizarMetaTag("property", "og:description", "Portfólio de Marco Severo");
    atualizarMetaTag("property", "og:url", window.location.href);
    atualizarMetaTag("property", "og:image", "");
    atualizarMetaTag("name", "twitter:image", "");
  }, []);

  useEffect(() => {
    if (!homeData) return;

    console.log("Dados completos da Home (homeData):", homeData);
    console.log("Campos ACF da Home (homeData.acf):", homeData.acf);
  }, [homeData]);

  useEffect(() => {
    if (projetos.length === 0) return;
    console.log("Todos os projetos:", projetos);
    console.log("Projetos em destaque na Home:", projetosDestaque);
  }, [projetos, projetosDestaque]);

  return (
    <>
      <main style={{ width: "100%" }}>
        <section
          style={{
            textAlign: "center",
            paddingInline: "1.5rem",
            maxWidth: "720px",
            marginInline: "auto",
          }}
        >
          {carregando && <p className="subtitle">Carregando...</p>}

          {erro && (
            <p className="subtitle" style={{ color: "#ff6b6b" }}>
              {erro}
            </p>
          )}

          {!carregando && !erro && !homeData && (
            <p className="subtitle">Página "home" não encontrada na API.</p>
          )}

          {!carregando && !erro && homeData && (
            <>
              <h1
                className="title"
                dangerouslySetInnerHTML={{ __html: homeData.title.rendered }}
              />

              {homeData.content?.rendered && (
                <div
                  className="subtitle"
                  dangerouslySetInnerHTML={{
                    __html: homeData.content.rendered,
                  }}
                />
              )}

              {projetosDestaque.length > 0 && (
                <ProjectList projetos={projetosDestaque} />
              )}

              <div style={{ marginTop: "2.4rem" }}>
                <Link
                  to="/projetos"
                  style={{
                    display: "inline-block",
                    padding: "0.9rem 2rem",
                    borderRadius: "6px",
                    border: "1px solid var(--color-title-primary)",
                    color: "var(--color-title-primary)",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Ver todos os projetos →
                </Link>
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}
