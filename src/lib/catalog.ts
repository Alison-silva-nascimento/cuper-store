import type { Product } from '../data/products'

export interface BagItem {
  id: string
  color: string
  size: string
  qty: number
}

export function filterProducts(
  items: Product[],
  category: string,
  search: string,
  favoriteIds: string[],
  onlyFavorites: boolean,
) {
  const term = search.trim().toLocaleLowerCase('pt-BR')
  return items.filter(
    (product) =>
      (category === 'Todos' || product.category === category) &&
      (!onlyFavorites || favoriteIds.includes(product.id)) &&
      product.name.toLocaleLowerCase('pt-BR').includes(term),
  )
}

export function createWhatsAppOrder(items: BagItem[], catalog: Product[]) {
  const lines = items.map((item) => {
    const product = catalog.find((candidate) => candidate.id === item.id)
    return `${item.qty}× ${product?.name ?? item.id} | Cor: ${item.color} | Tamanho: ${item.size}`
  })
  return `Olá, CUPER STORE! Tenho interesse nas seguintes peças:\n\n${lines.join('\n')}\n\nPodem confirmar os valores e a disponibilidade?`
}
