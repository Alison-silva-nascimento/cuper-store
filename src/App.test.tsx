import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('CUPER STORE V3', () => {
  beforeEach(() => localStorage.clear())

  it('renderiza o catálogo completo e pesquisa', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )
    expect(screen.getByText('32 peças')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Pesquisar' }))
    await user.type(screen.getByRole('searchbox', { name: 'Buscar produtos' }), 'Jaqueta')
    expect(screen.getByText('1 peças')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ver Jaqueta puffer preta' })).toBeInTheDocument()
  })

  it('mantém favoritos e sacola funcionais', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )
    await user.click(screen.getByRole('button', { name: 'Favoritar Camisa escura' }))
    expect(screen.getByRole('button', { name: 'Ver favoritos' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    await user.click(screen.getByRole('button', { name: 'Ver Camisa escura' }))
    await user.click(screen.getByRole('button', { name: /Adicionar à sacola/ }))
    await user.click(screen.getByRole('button', { name: 'Abrir sacola' }))
    expect(screen.getByText('Sua sacola.')).toBeInTheDocument()
    expect(screen.getAllByText(/R\$\s*189,90/).length).toBeGreaterThan(0)
    await user.click(screen.getByRole('button', { name: /Ir para checkout/ }))
    expect(screen.getByRole('heading', { name: 'Finalizar pedido.' })).toBeInTheDocument()
    expect(screen.getByLabelText('Nome completo')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Ver opção Pix ilustrativa' }))
    expect(screen.getByText('NÃO VÁLIDO PARA PAGAMENTO')).toBeInTheDocument()
  })
})
