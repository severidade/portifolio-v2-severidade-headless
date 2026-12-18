import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProjetos } from "../services/api";
import { atualizarMetaTag } from "../utils/seo";
import { extrairUrlImagem, getAvatar } from "../utils/customFields";
import "../CSS/project_list.css";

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

  return (
    <section className="project_list_container">
      {/* <h1 className="title">Projetos</h1> */}
      {/* Somente para controle do retorno da api talvez remova */}
      {carregando && <p className="subtitle">Carregando projetos...</p>}

      {erro && (
        <p className="subtitle" style={{ color: "#ff6b6b" }}>
          {erro}
        </p>
      )}

      {!carregando && !erro && (
        <ul className="project_list_content">
          {projetos.length === 0 ? (
            <li className="project_item_empty">
              Nenhum projeto publicado encontrado.
            </li>
          ) : (
            projetos.map((projeto) => {
              const rotaProjeto = projeto.slug || String(projeto.id);

              const avatarOriginal = extrairUrlImagem(
                projeto.acf?.imagem_avatar,
              );

              // Ao chamar getAvatar(), informe o tamanho desejado: "thumbnail", "medium", "medium_large" ou "large" (padrão: "thumbnail"). Caso o tamanho não exista, retorna a URL original.
              const avatarThumb = getAvatar(
                projeto.acf?.imagem_avatar,
                "medium_large",
              );

              return (
                <li key={projeto.id} className="project_item">
                  <div className="container_project_avatar ">
                    {avatarThumb ? (
                      <img
                        className="avatar_project"
                        src={avatarThumb}
                        alt={projeto.title.rendered}
                        onError={(e) => {
                          if (
                            avatarOriginal &&
                            e.currentTarget.src !== avatarOriginal
                          ) {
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
                    <h3 className="project_title">
                      <Link
                        to={`/projetos/${rotaProjeto}`}
                        // nao remover essa classe
                        className="project_card_link"
                        dangerouslySetInnerHTML={{
                          __html: projeto.title.rendered,
                        }}
                      />
                    </h3>

                    {/* {projeto.acf?.lead ? (
                      <p className="project_description">{projeto.acf.lead}</p>
                    ) : (
                      projeto.excerpt?.rendered && (
                        <div
                          className="project_description"
                          dangerouslySetInnerHTML={{
                            __html: projeto.excerpt.rendered,
                          }}
                        />
                      )
                    )} */}

                    {/* {projeto.acf?.resumo ? (
                      <p className="project_description">
                        {projeto.acf.resumo}
                      </p>
                    ) : projeto.acf?.lead ? (
                      <p className="project_description">{projeto.acf.lead}</p>
                    ) : (
                      projeto.excerpt?.rendered && (
                        <div
                          className="project_description"
                          dangerouslySetInnerHTML={{
                            __html: projeto.excerpt.rendered,
                          }}
                        />
                      )
                    )} */}
                    {projeto.acf?.resumo ? (
                      <p className="project_description">
                        {projeto.acf.resumo}
                      </p>
                    ) : (
                      <p className="project_description_alert">
                        ⚠️ Administrador: lembre-se de preencher o campo Resumo
                        deste projeto no WordPress.
                      </p>
                    )}

                    <span className="project_cta" aria-hidden="true">
                      Ver projeto →
                    </span>
                  </div>
                </li>
              );
            })
          )}
        </ul>
      )}
    </section>
  );
}
