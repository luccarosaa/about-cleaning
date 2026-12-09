export interface BrandHighlight {
  id: string;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
}

export const FEATURED_BRANDS: BrandHighlight[] = [
  {
    id: 'barbarex',
    name: 'Barbarex',
    category: 'Limpeza Pesada & Uso Geral',
    summary:
      'Linha tradicional de alto rendimento para higienização diária, superfícies externas e desinfecção profunda.',
    highlights: [
      'Água Sanitária tripla ação com cloro ativo',
      'Limpa Pedras para ardósia, pedra mineira e calçadas',
      'Cloro Gel concentrado que não respinga',
    ],
  },
  {
    id: 'deoline',
    name: 'Deoline',
    category: 'Limpeza Profissional & Superfícies',
    summary:
      'Fórmulas técnicas desenvolvidas para acabamento impecável em hotelaria, condomínios e residências.',
    highlights: [
      'Limpa Box com ação hidrorrepelente',
      'Remoção de oleosidade e resíduos em vidros e espelhos',
      'Linha profissional de cuidado com ambientes',
    ],
  },
  {
    id: 'renko-klyo',
    name: 'Renko / Klyo',
    category: 'Químicos Profissionais & Inox',
    summary:
      'Soluções químicas de alta performance para tratamento técnico de superfícies metálicas, pisos e cozinhas.',
    highlights: [
      'Klyo Renova Inox para aço inox e peças cromadas',
      'Limpadores técnicos para pisos e porcelanatos',
      'Concentrados de alto rendimento para uso B2B',
    ],
  },
  {
    id: 'veja',
    name: 'Veja',
    category: 'Vidros & Manutenção Diária',
    summary:
      'Praticidade e secagem rápida para vitrines, fachadas de vidro, recepções e limpeza cotidiana.',
    highlights: [
      'Veja Vidrex para vidros, espelhos e acrílicos',
      'Limpeza sem manchas para comércios e suítes',
      'Opções pronto uso e refil econômico',
    ],
  },
  {
    id: 'institucional-5l',
    name: 'Linha Institucional 5L',
    category: 'Hotelaria, Restaurantes & Condomínios',
    summary:
      'Galões concentrados para operações contínuas de limpeza, cozinhas comerciais e lavanderias profissionais.',
    highlights: [
      'Detergente neutro, desengordurante e pós-obra 5L',
      'Desinfetantes concentrados e sabonete líquido perolado',
      'Lava-roupas e amaciante para enxovais de hotelaria',
    ],
  },
  {
    id: 'descartaveis-acessorios',
    name: 'Descartáveis & Equipamentos',
    category: 'Reposição & Utensílios Profissionais',
    summary:
      'Tudo o que sua equipe de limpeza e governança precisa para manter a rotina abastecida.',
    highlights: [
      'Papel toalha interfolhado e papel higiênico rolão',
      'Sacos de lixo reforçados em diversas litragens',
      'Mops, rodos profissionais, fibras e microfibras',
    ],
  },
];
