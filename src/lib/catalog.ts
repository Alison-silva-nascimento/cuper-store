import type { Product } from '../data/products'

export interface BagItem {
  id: string
  color: string
  size: string
  qty: number
}

export interface Customer {
  name: string
  whatsapp: string
  email: string
  fulfillment: 'retirada' | 'entrega'
  address: string
  cep?: string
  number?: string
  complement?: string
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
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

export function createWhatsAppOrder(items: BagItem[], catalog: Product[], customer?: Customer) {
  const lines = items.map((item) => {
    const product = catalog.find((candidate) => candidate.id === item.id)
    const subtotal = (product?.price ?? 0) * item.qty
    return `${item.qty}× ${product?.name ?? item.id} | Cor: ${item.color} | Tamanho: ${item.size} | Unitário: ${formatPrice(product?.price ?? 0)} | Subtotal: ${formatPrice(subtotal)}`
  })
  const total = items.reduce((sum, item) => {
    const product = catalog.find((candidate) => candidate.id === item.id)
    return sum + (product?.price ?? 0) * item.qty
  }, 0)
  const contact = customer
    ? `Nome: ${customer.name}\nWhatsApp: ${customer.whatsapp}\nE-mail: ${customer.email || 'Não informado'}\nRecebimento: ${customer.fulfillment === 'retirada' ? 'Retirada na loja' : `Entrega — CEP: ${customer.cep || "Não informado"}; ${customer.address}, nº ${customer.number || "Não informado"}${customer.complement ? `, ${customer.complement}` : ""}`}`
    : ''
  return `Olá, CUPER STORE! Este é um pedido demonstrativo.\n\n${contact}${contact ? '\n\n' : ''}ITENS\n${lines.join('\n')}\n\n${customer?.fulfillment === 'entrega' ? 'SUBTOTAL ILUSTRATIVO' : 'TOTAL ILUSTRATIVO'}: ${formatPrice(total)}${customer?.fulfillment === 'entrega' ? '\nFrete a combinar. Total final a confirmar.' : ''}\n\nPor favor, confirmem valores e disponibilidade antes de concluir.`
}
