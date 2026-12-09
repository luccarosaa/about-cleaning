export interface BrandHighlight {
  id: string;
  index: string;
  name: string;
  category: string;
  brandName: string;
  brandLogo: string;
  summary: string;
}

export const FEATURED_BRANDS: BrandHighlight[] = [
  {
    id: 'agua-sanitaria-barbarex',
    index: '01',
    name: 'Água Sanitária Barbarex',
    category: 'Barbarex · Desinfecção',
    brandName: 'Barbarex',
    brandLogo: './assets/brands/barbarex.png',
    summary:
      'Com Cloro Ativo e tripla ação, alveja, desinfecta e elimina bactérias. Ideal para desencardir roupas brancas, quintais, pisos da cozinha e azulejos do banheiro.',
  },
  {
    id: 'limpa-pedras-barbarex',
    index: '02',
    name: 'Limpa Pedras Barbarex',
    category: 'Barbarex · Áreas Externas',
    brandName: 'Barbarex',
    brandLogo: './assets/brands/barbarex.png',
    summary:
      'Desenvolvido com alta eficiência para remoção de sujeiras na limpeza cotidiana. Indicado para todos os tipos de pedra, como ardósia, cimentado e pedra mineira.',
  },
  {
    id: 'klyo-renova-inox',
    index: '03',
    name: 'Klyo Renova Inox',
    category: 'Renko / Klyo · Metais & Inox',
    brandName: 'Renko',
    brandLogo: './assets/brands/renko.png',
    summary:
      'Fórmula técnica desenvolvida para restaurar o brilho natural de peças cromadas e superfícies de aço inox, formando uma película protetiva contra marcas ao toque.',
  },
  {
    id: 'limpa-box-deoline',
    index: '04',
    name: 'Limpa Box Deoline',
    category: 'Deoline · Banheiros & Vidros',
    brandName: 'Deoline',
    brandLogo: './assets/brands/deoline.svg',
    summary:
      'Remove oleosidade e resíduos de sabonete e shampoo em vidros, espelhos e paredes do banheiro. Sua ação hidrorrepelente mantém o brilho e a limpeza por mais tempo.',
  },
  {
    id: 'limpa-vidros-veja-vidrex',
    index: '05',
    name: 'Limpa Vidros Veja Vidrex',
    category: 'Veja® · Vidros & Acrílicos',
    brandName: 'Veja',
    brandLogo: './assets/brands/veja.png',
    summary:
      'A Linha Veja® Vidrex deixa vidros, vitrines, espelhos e acrílicos limpos e brilhantes. Basta aplicar e passar o pano para remover sujeiras e resíduos sem esforço.',
  },
  {
    id: 'cloro-gel-barbarex',
    index: '06',
    name: 'Cloro Gel Barbarex',
    category: 'Barbarex · Limpeza Pesada',
    brandName: 'Barbarex',
    brandLogo: './assets/brands/barbarex.png',
    summary:
      'Tira limo, perfuma, desinfecta e elimina 99% dos germes com praticidade e economia. Sua textura em gel não respinga, evitando manchas durante a aplicação.',
  },
];
