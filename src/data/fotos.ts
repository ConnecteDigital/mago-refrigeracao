import type { ImageMetadata } from 'astro';

// Uma foto por serviço (src/assets/fotos/<slug>.jpg).
// Os originais ficam em fotos/<slug>/ na raiz do repositório.
const arquivos = import.meta.glob<{ default: ImageMetadata }>('../assets/fotos/*.jpg', { eager: true });

const alts: Record<string, string> = {
  'conserto-de-geladeira':
    'Técnicos da Mago Refrigeração consertando o compressor de uma geladeira inox na cozinha da cliente',
  'conserto-de-freezer': 'Técnico da Mago Refrigeração fazendo manutenção em um freezer horizontal',
  'freezer-de-sorveteria': 'Técnicos da Mago Refrigeração consertando o freezer expositor de uma sorveteria',
  'refrigeracao-para-acougue':
    'Técnicos da Mago Refrigeração fazendo manutenção no evaporador da câmara fria de um açougue',
  'ilhas-e-expositores': 'Freezer horizontal, ilha de congelados e geladeiras atendidos pela Mago Refrigeração',
};

export interface Foto {
  src: ImageMetadata;
  alt: string;
}

export function fotoDoServico(slug: string): Foto | undefined {
  const mod = arquivos[`../assets/fotos/${slug}.jpg`];
  if (!mod) return undefined;
  return { src: mod.default, alt: alts[slug] ?? 'Serviço realizado pela Mago Refrigeração' };
}
