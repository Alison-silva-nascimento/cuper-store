import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(cleanup)

Element.prototype.scrollIntoView = vi.fn()

HTMLDialogElement.prototype.showModal ??= function showModal() {
  this.setAttribute('open', '')
}

HTMLDialogElement.prototype.close ??= function close() {
  this.removeAttribute('open')
}
