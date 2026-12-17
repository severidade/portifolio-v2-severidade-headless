// Funções responsáveis por tratar os campos customizados oriundos do plugin ACF/SCF

import type {
  ImagemWP,
  TamanhoImagemWP,
  ProjetoCompleto,
  SocialLinksWP,
  SocialLinkItem,
} from "../types/wordpressApi";

export function extrairUrlImagem(campo?: ImagemWP): string | undefined {
  if (!campo) return undefined;
  if (typeof campo === "string") return campo;
  return campo.url;
}

export function extrairUrlLink(campo: unknown): string | undefined {
  if (!campo) return undefined;

  if (typeof campo === "string") {
    const urlLimpa = campo.trim();
    return urlLimpa || undefined;
  }

  if (typeof campo === "object" && "url" in campo) {
    const url = (campo as { url?: unknown }).url;
    return typeof url === "string" && url.trim() ? url.trim() : undefined;
  }

  return undefined;
}

/**
 * GtAvatar Retorna a imagem vinda do ACF/SCF do campo Avatar (padrão: thumbnail 150×150 px).
 *
 * Lembrando que toda imagem salva no WordPress gera automaticamente estes formatos:
 * - thumbnail — geralmente 150×150 px (recorte quadrado).
 * - medium — geralmente até 300×300 px (mantendo a proporção da imagem original).
 * - medium_large — até 768 px de largura (proporcional).
 * - large — geralmente até 1024×1024 px (proporcional).
 * - url (original / full) — a imagem exatamente no tamanho em que foi enviada.
 */

export function getAvatar(
  campo?: ImagemWP,
  tamanho: TamanhoImagemWP = "thumbnail"
): string | undefined {
  if (!campo) return undefined;

  if (typeof campo === "object" && campo.sizes?.[tamanho]) {
    return campo.sizes[tamanho];
  }

  const urlOriginal = extrairUrlImagem(campo);
  if (!urlOriginal) return undefined;

  if (tamanho === "thumbnail") {
    if (/-150x150\.[^.?]+(\?.*)?$/i.test(urlOriginal)) {
      return urlOriginal;
    }
    return urlOriginal.replace(/(\.[^.?]+)(\?.*)?$/, "-150x150$1$2");
  }

  return urlOriginal;
}

export function getImagemPrincipal(
  projeto: ProjetoCompleto
): string | undefined {
  return (
    extrairUrlImagem(projeto.acf?.imagem_principal) ||
    extrairUrlImagem(projeto.acf?.imagem) ||
    extrairUrlImagem(projeto.acf?.capa) ||
    projeto._embedded?.["wp:featuredmedia"]?.[0]?.source_url
  );
}

export function extrairSocialLinks(
  dados: SocialLinksWP | null | undefined,
  redes: ReadonlyArray<{
    key:
      "social_linkedin" | "social_github" | "social_codepen" | "social_behance";
    fallbackName: string;
  }>
): SocialLinkItem[] {
  const acf = dados?.acf;
  if (!acf) return [];

  return redes.reduce<SocialLinkItem[]>((lista, rede) => {
    const href = extrairUrlLink(acf[rede.key]);
    if (!href) return lista;

    const source = acf[`${rede.key}_source`];
    const name = source?.label?.trim() || rede.fallbackName;

    lista.push({ name, href });
    return lista;
  }, []);
}