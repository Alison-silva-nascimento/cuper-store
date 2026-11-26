import { describe, expect, it } from 'vitest'
import { categories, products } from '../data/products'
import { createWhatsAppOrder, filterProducts } from './catalog'

describe('catálogo local da V2.7', () => {
  it('mantém os 32 produtos e as 11 categorias', () => {
    expect(products).toHaveLength(32)
    expect(categories).toHaveLength(11)
    expect(new Set(products.map((product) => product.category))).toEqual(new Set(categories))
  })

  it('filtra por categoria, busca e favoritos', () => {
    expect(filterProducts(products, 'Tênis', '', [], false)).toHaveLength(5)
    expect(
      filterProducts(products, 'Todos', 'jaqueta', [], false).map((product) => product.id),
    ).toEqual(['p33'])
    expect(
      filterProducts(products, 'Todos', '', ['p8'], true).map((product) => product.id),
    ).toEqual(['p8'])
  })

  it('gera a consulta da sacola para WhatsApp', () => {
    const message = createWhatsAppOrder(
      [{ id: 'p8', color: 'A consultar', size: 'A consultar', qty: 2 }],
      products,
    )
    expect(message).toContain('2× Camisa escura')
    expect(message.replaceAll('\u00a0', ' ')).toContain('TOTAL ILUSTRATIVO: R$ 379,80')
    expect(message).toContain('confirmem valores e disponibilidade')
  })
})
