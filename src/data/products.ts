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
      'A Água Sanitária Barbarex tem tripla ação: ela alveja, desinfecta e tem poder bactericida. Pode ser usada para desencardir roupas brancas, limpar a casa, desinfectar o quintal, os pisos da cozinha e os azulejos do banheiro. Possui Cloro Ativo.',
  },
  {
    id: 'limpa-pedras-barbarex',
    index: '02',
    name: 'Limpa Pedras Barbarex',
    category: 'Barbarex · Áreas Externas',
    brandName: 'Barbarex',
    brandLogo: './assets/brands/barbarex.png',
    summary:
      'O Limpa Pedras Barbarex tem alta eficiência na remoção de sujeiras, usado para uma limpeza cotidiana. Aplique em qualquer tipo de pedra: ardósia, cimentado, pedra mineira, etc.',
  },
  {
    id: 'klyo-renova-inox',
    index: '03',
    name: 'Klyo Renova Inox',
    category: 'Renko / Klyo · Metais & Inox',
    brandName: 'Renko',
    brandLogo: './assets/brands/renko.png',
    summary:
      'Produto desenvolvido para restauração de brilho em peças cromadas e superfícies de aço inox. Forma uma película protetiva ao toque.',
  },
  {
    id: 'limpa-box-deoline',
    index: '04',
    name: 'Limpa Box Deoline',
    category: 'Deoline · Banheiros & Vidros',
    brandName: 'Deoline',
    brandLogo: './assets/brands/deoline.svg',
    summary:
      'O Limpa Box Deoline é ideal para limpeza e remoção de oleosidade e sujeiras formadas por resíduos de sabonete e shampoo. Indicado para limpeza de vidros, espelhos e paredes do banheiro. Com ação hidrorrepelente, seu brilho e limpeza duram por muito mais tempo.',
  },
  {
    id: 'limpa-vidros-veja-vidrex',
    index: '05',
    name: 'Limpa Vidros Veja Vidrex',
    category: 'Veja® · Vidros & Acrílicos',
    brandName: 'Veja',
    brandLogo: './assets/brands/veja.png',
    summary:
      'A Linha Veja® Vidrex deixa vidros, vitrines, espelhos ou acrílicos limpos e brilhantes. Basta aplicar e passar o pano, que todas as sujeiras e resíduos somem com pouco esforço.',
  },
  {
    id: 'cloro-gel-barbarex',
    index: '06',
    name: 'Cloro Gel Barbarex',
    category: 'Barbarex · Limpeza Pesada',
    brandName: 'Barbarex',
    brandLogo: './assets/brands/barbarex.png',
    summary:
      'O Cloro Gel Barbarex possui grande poder de limpeza, tira limo, perfuma, desinfecta e elimina os germes (99%) e além de tudo isso, deixa a casa perfumada. Sua textura em gel não respinga o que evita manchas. Tudo isso com muita praticidade e economia.',
  },
];
