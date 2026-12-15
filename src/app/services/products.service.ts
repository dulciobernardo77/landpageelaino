import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

/**
 * Local product catalogue.
 * When the catalogue becomes dynamic, this is the only place that needs to
 * change (e.g. to an HttpClient call against a Spring Boot API).
 */
const PRODUCTS: readonly Product[] = [
  {
    slug: 'fregona-giratoria',
    name: 'Fregona Giratória',
    category: 'Limpeza',
    tagline: 'Lavar o chão sem esforço e sem molhar as mãos.',
    description:
      'Conjunto de balde com sistema de rotação e esfregona de cabeça giratória. O cesto do balde torce a esfregona por rotação, sem necessidade de a apertar com as mãos, o que torna a limpeza mais rápida e higiénica.',
    image: 'images/fregona-giratoria.webp',
    imageAlt: 'Fregona giratória com balde de rotação nas cores verde, azul e vermelho',
    offerImages: {
      single: {
        src: 'images/fregona-giratoria-1.webp',
        alt: 'Uma fregona giratória com balde verde',
      },
      pair: {
        src: 'images/fregona-giratoria-2.webp',
        alt: 'Duas fregonas giratórias com balde verde',
      },
    },
    colorLabel: 'Cor do balde',
    colors: [
      { id: 'verde', label: 'Verde', swatch: '#82bf0a' },
      { id: 'azul', label: 'Azul', swatch: '#2289cf' },
      { id: 'vermelho', label: 'Vermelho', swatch: '#c9111a' },
    ],
    features: [
      'Balde com cesto de rotação para torcer a esfregona',
      'Cabeça giratória que alcança cantos e debaixo dos móveis',
      'Três cores à escolha: verde, azul e vermelho',
      'Cabo resistente com pega confortável',
      'Fibra absorvente, fácil de lavar e reutilizável',
    ],
    benefits: ['Menos esforço', 'Sem molhar as mãos', 'Poupa tempo'],
    price: '18.500 Kz',
    priceAmount: 18500,
    priceNote: 'Entrega grátis em toda Luanda. Pagamento na entrega.',
  },
  {
    slug: 'maquina-algodao-doce',
    name: 'Máquina de Algodão Doce',
    category: 'Festas e eventos',
    tagline: 'Algodão doce pronto em minutos, em qualquer lugar.',
    description:
      'Máquina simples de algodão doce, prática de montar e de usar. Ligue, adiciona o açúcar e começa a servir — ideal para festas, aniversários, eventos e para momentos em família.',
    image: 'images/maquina-algodao-doce.webp',
    imageAlt:
      'Máquina de algodão doce rosa com tampa transparente, colher medidora e paus de madeira',
    offerImages: {
      single: {
        src: 'images/maquina-algodao-doce.webp',
        alt: 'Uma máquina de algodão doce rosa com tampa transparente, colher medidora e paus de madeira',
      },
      pair: {
        src: 'images/maquina-algodao-doce-2.webp',
        alt: 'Duas máquinas de algodão doce rosa com tampa transparente',
      },
    },
    features: [
      'Prepara algodão doce em poucos minutos',
      'Tampa transparente de proteção',
      'Inclui colher medidora e paus de madeira',
      'Formato compacto e fácil de transportar',
      'Ideal para festas, aniversários e eventos',
      'Simples de usar e de limpar',
    ],
    benefits: ['Diversão garantida', 'Fácil de usar', 'Compacta'],
    price: '24.000 Kz',
    priceAmount: 24000,
    priceNote: 'Entrega grátis em toda Luanda. Pagamento na entrega.',
  },
];

@Injectable({ providedIn: 'root' })
export class ProductsService {
  readonly products: readonly Product[] = PRODUCTS;

  findBySlug(slug: string | null | undefined): Product | undefined {
    if (!slug) {
      return undefined;
    }

    return this.products.find((product) => product.slug === slug);
  }
}
