export const categories = [
  'Camisas',
  'Camisetas',
  'Roupas de inverno',
  'Calças',
  'Bermudas / Shorts',
  'Óculos',
  'Sapatos sociais',
  'Tênis',
  'Relógios',
  'Perfumes',
  'Bonés',
] as const

export type Category = (typeof categories)[number]

export interface Product {
  id: string
  name: string
  category: Category
  image: string
  colors: string[]
  sizes: string[]
  tag: string
}

const defaults = { colors: ['A consultar'], sizes: ['A consultar'], tag: '' }

export const products: Product[] = [
  { id: 'p8', name: 'Camisa escura', category: 'Camisas', image: 'p8', ...defaults },
  { id: 'p9', name: 'Polo bege', category: 'Camisetas', image: 'p9', ...defaults },
  { id: 'p20', name: 'Camisa clara', category: 'Camisas', image: 'p20', ...defaults },
  { id: 'p19', name: 'Calça escura · look', category: 'Calças', image: 'p19', ...defaults },
  {
    id: 'p23',
    name: 'Seleção de bermudas',
    category: 'Bermudas / Shorts',
    image: 'p23',
    ...defaults,
  },
  { id: 'p2', name: 'Óculos · seleção', category: 'Óculos', image: 'p2', ...defaults },
  {
    id: 'p12',
    name: 'Calçado preto sem cadarço',
    category: 'Sapatos sociais',
    image: 'p12',
    ...defaults,
  },
  { id: 'p10', name: 'Tênis claro', category: 'Tênis', image: 'p10', ...defaults },
  { id: 'p4', name: 'Relógio preto', category: 'Relógios', image: 'p4', ...defaults },
  { id: 'p3', name: 'Perfume · frasco dourado', category: 'Perfumes', image: 'p3', ...defaults },
  { id: 'p13', name: 'Camiseta preta estampada', category: 'Camisetas', image: 'p13', ...defaults },
  {
    id: 'p15',
    name: 'Camiseta branca estampada',
    category: 'Camisetas',
    image: 'p15',
    ...defaults,
  },
  { id: 'p11', name: 'Tênis branco', category: 'Tênis', image: 'p11', ...defaults },
  { id: 'p16', name: 'Tênis preto · sola clara', category: 'Tênis', image: 'p16', ...defaults },
  { id: 'p17', name: 'Tênis preto esportivo', category: 'Tênis', image: 'p17', ...defaults },
  { id: 'p18', name: 'Tênis bege', category: 'Tênis', image: 'p18', ...defaults },
  { id: 'p5', name: 'Perfumes em estojo', category: 'Perfumes', image: 'p5', ...defaults },
  { id: 'p14', name: 'Perfume · frasco redondo', category: 'Perfumes', image: 'p14', ...defaults },
  { id: 'p6', name: 'Óculos escuros · seleção', category: 'Óculos', image: 'p6', ...defaults },
  {
    id: 'p21',
    name: 'Bermudas em tons neutros',
    category: 'Bermudas / Shorts',
    image: 'p21',
    ...defaults,
  },
  { id: 'p22', name: 'Camisetas coloridas', category: 'Camisetas', image: 'p22', ...defaults },
  { id: 'p24', name: 'Bermudas BOSS', category: 'Bermudas / Shorts', image: 'p24', ...defaults },
  { id: 'p25', name: 'Camiseta esportiva azul', category: 'Camisetas', image: 'p25', ...defaults },
  { id: 'p27', name: 'Polo verde', category: 'Camisetas', image: 'p27', ...defaults },
  { id: 'p1', name: 'Bonés · tons claros', category: 'Bonés', image: 'p1', ...defaults },
  { id: 'p7', name: 'Bonés esportivos', category: 'Bonés', image: 'p7', ...defaults },
  {
    id: 'p26',
    name: 'Camiseta esportiva · look',
    category: 'Camisetas',
    image: 'p26',
    ...defaults,
  },
  {
    id: 'p30',
    name: 'Relógio prateado com mostrador azul',
    category: 'Relógios',
    image: 'p30',
    ...defaults,
  },
  {
    id: 'p31',
    name: 'Óculos de sol · seleção de modelos',
    category: 'Óculos',
    image: 'p31',
    ...defaults,
  },
  {
    id: 'p32',
    name: 'Blusa de manga longa bege',
    category: 'Roupas de inverno',
    image: 'p32',
    ...defaults,
  },
  {
    id: 'p33',
    name: 'Jaqueta puffer preta',
    category: 'Roupas de inverno',
    image: 'p33',
    ...defaults,
  },
  {
    id: 'p34',
    name: 'Blusa de manga longa branca',
    category: 'Roupas de inverno',
    image: 'p34',
    ...defaults,
  },
]
