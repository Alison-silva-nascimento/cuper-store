import { useEffect, useMemo, useRef, useState } from 'react'
import { categories, products, type Product } from './data/products'
import { createWhatsAppOrder, filterProducts, type BagItem } from './lib/catalog'

const WHATSAPP = '5564992411217'

function readStored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key)
    return value ? (JSON.parse(value) as T) : fallback
  } catch {
    return fallback
  }
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M5 7.5h14l1 13H4l1-13Z" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="30"
      height="30"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.174.198-.298.297-.497.1-.198.05-.372-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.377l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.897 9.82 9.82 0 0 1 2.893 6.994c-.002 5.45-4.437 9.884-9.885 9.884M20.463 3.488A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413" />
    </svg>
  )
}

interface ProductModalProps {
  product: Product | null
  dialogRef: React.RefObject<HTMLDialogElement | null>
  onClose: () => void
  onAdd: (product: Product) => void
}

function ProductModal({ product, dialogRef, onClose, onAdd }: ProductModalProps) {
  if (!product) return <dialog ref={dialogRef} id="productModal" />
  return (
    <dialog ref={dialogRef} id="productModal" onClose={onClose}>
      <button
        className="close"
        aria-label="Fechar produto"
        onClick={() => dialogRef.current?.close()}
      >
        ✕
      </button>
      <div id="productDetail">
        <div className="detail-photo">
          <img src={`/assets/${product.image}.jpg`} alt={product.name} />
        </div>
        <div className="detail-copy">
          <span className="eyebrow">CUPER STORE / {product.category.toUpperCase()}</span>
          <h2>{product.name}</h2>
          <p>Valor sob consulta</p>
          <p>Consulte nossa equipe para conhecer os detalhes.</p>
          <label>Cor</label>
          <div className="options">
            <button className="selected" type="button">
              {product.colors[0]}
            </button>
          </div>
          <label>Tamanho</label>
          <div className="options">
            <button className="selected" type="button" aria-pressed="true">
              {product.sizes[0]}
            </button>
          </div>
          <button className="button" onClick={() => onAdd(product)}>
            Adicionar à sacola <span>+</span>
          </button>
          <a
            className="button direct"
            target="_blank"
            rel="noopener noreferrer"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá! Gostaria de consultar: ${product.name}`)}`}
          >
            Consultar esta peça ↗
          </a>
          <small>
            Nomes descritivos; opções a confirmar. Consulte a loja sobre material, medidas, valores
            e disponibilidade.
          </small>
        </div>
      </div>
    </dialog>
  )
}

interface BagModalProps {
  items: BagItem[]
  dialogRef: React.RefObject<HTMLDialogElement | null>
  onChangeQuantity: (index: number, delta: number) => void
  onRemove: (index: number) => void
}

function BagModal({ items, dialogRef, onChangeQuantity, onRemove }: BagModalProps) {
  const [note, setNote] = useState('')
  const order = createWhatsAppOrder(items, products)
  const consult = () => {
    if (!items.length) return
    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(order)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }
  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(order)
      setNote('Lista copiada!')
    } catch {
      setNote(order)
    }
  }
  return (
    <dialog ref={dialogRef} id="bagModal" onClose={() => setNote('')}>
      <div className="bag-head">
        <h2>Sua sacola.</h2>
        <button
          className="close"
          aria-label="Fechar sacola"
          onClick={() => dialogRef.current?.close()}
        >
          ✕
        </button>
      </div>
      <div id="bagItems">
        {items.length ? (
          items.map((item, index) => {
            const product = products.find((candidate) => candidate.id === item.id)!
            return (
              <div className="bag-row" key={`${item.id}-${item.color}-${item.size}`}>
                <img src={`/assets/${product.image}.jpg`} alt={product.name} />
                <div>
                  <h3>{product.name}</h3>
                  <p>
                    {item.color} / {item.size}
                  </p>
                  <p>Valor sob consulta</p>
                  <div className="quantity">
                    <button
                      aria-label="Diminuir quantidade"
                      onClick={() => onChangeQuantity(index, -1)}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      aria-label="Aumentar quantidade"
                      onClick={() => onChangeQuantity(index, 1)}
                    >
                      +
                    </button>
                    <button className="remove" onClick={() => onRemove(index)}>
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        ) : (
          <p>Sua sacola está vazia. Explore a coleção e escolha suas peças.</p>
        )}
      </div>
      <p className="bag-disclaimer">A loja confirma valores e disponibilidade no atendimento.</p>
      <button id="checkout" className="button" disabled={!items.length} onClick={consult}>
        Consultar pelo WhatsApp ↗
      </button>
      <p id="checkoutNote" role="status" style={{ whiteSpace: 'pre-wrap' }}>
        {note}
      </p>
      <button id="copyOrder" className="text-button" disabled={!items.length} onClick={copyOrder}>
        Copiar lista de interesse
      </button>
    </dialog>
  )
}

export default function App() {
  const [category, setCategory] = useState('Todos')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('featured')
  const [searchOpen, setSearchOpen] = useState(false)
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [favorites, setFavorites] = useState<string[]>(() => readStored('cuperstore-favorites', []))
  const [bag, setBag] = useState<BagItem[]>(() => readStored('cuperstore-bag', []))
  const [selected, setSelected] = useState<Product | null>(null)
  const [toast, setToast] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const productDialog = useRef<HTMLDialogElement>(null)
  const bagDialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    localStorage.setItem('cuperstore-favorites', JSON.stringify(favorites))
  }, [favorites])
  useEffect(() => {
    localStorage.setItem('cuperstore-bag', JSON.stringify(bag))
  }, [bag])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2500)
    return () => window.clearTimeout(timer)
  }, [toast])

  const visibleProducts = useMemo(() => {
    const filtered = filterProducts(products, category, search, favorites, onlyFavorites)
    return sort === 'az'
      ? [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
      : filtered
  }, [category, search, favorites, onlyFavorites, sort])
  const bagCount = bag.reduce((total, item) => total + item.qty, 0)
  const openProduct = (product: Product) => {
    setSelected(product)
    window.setTimeout(() => productDialog.current?.showModal(), 0)
  }
  const addToBag = (product: Product) => {
    setBag((current) => {
      const index = current.findIndex(
        (item) =>
          item.id === product.id &&
          item.color === product.colors[0] &&
          item.size === product.sizes[0],
      )
      if (index < 0)
        return [
          ...current,
          { id: product.id, color: product.colors[0], size: product.sizes[0], qty: 1 },
        ]
      return current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, qty: Math.min(99, item.qty + 1) } : item,
      )
    })
    productDialog.current?.close()
    setToast('Peça adicionada à sua sacola.')
  }

  return (
    <div id="inicio">
      <div className="announcement">MODA UNISSEX / ATENDIMENTO PERSONALIZADO</div>
      <header className={scrolled ? 'is-scrolled' : ''}>
        <a className="brand" href="#inicio">
          <img className="logo" src="/assets/logo.png" alt="CUPER STORE" />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#inicio">Início</a>
          <a href="#catalogo">Coleção</a>
          <a href="#universo">Sobre</a>
          <a href="#contato">Localização</a>
        </nav>
        <div className="actions">
          <button
            aria-label="Pesquisar"
            onClick={() => {
              setSearchOpen((value) => !value)
              document.getElementById('catalogo')?.scrollIntoView()
            }}
          >
            ⌕
          </button>
          <button
            aria-label="Ver favoritos"
            aria-pressed={onlyFavorites}
            onClick={() => {
              setOnlyFavorites((value) => !value)
              document.getElementById('catalogo')?.scrollIntoView()
            }}
          >
            <HeartIcon />
            <span className="action-label">Favoritos</span>
            <small>{favorites.length}</small>
          </button>
          <button aria-label="Abrir sacola" onClick={() => bagDialog.current?.showModal()}>
            <BagIcon />
            <span className="action-label">Sacola</span>
            <small>{bagCount}</small>
          </button>
        </div>
      </header>
      <main>
        <section className="hero campaign-hero" aria-label="Coleção CUPER STORE">
          <div className="campaign-main">
            <img
              src="/assets/hero-editorial.jpg"
              alt="Modelo com camisa xadrez em ambiente externo"
              fetchPriority="high"
            />
            <span className="campaign-index">01 / CUPER STORE</span>
          </div>
          <div className="campaign-portrait">
            <img
              src="/assets/hero-social.jpg"
              alt="Modelo com traje social preto"
              fetchPriority="high"
            />
          </div>
          <div className="campaign-bottom">
            <h1>
              Vista sua
              <br />
              identidade.
            </h1>
            <a href="#catalogo" className="campaign-link">
              Explorar coleção <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <div className="campaign-caption">
          <span>MODA UNISSEX & ACESSÓRIOS</span>
          <span>O SEU PRÓPRIO RITMO.</span>
          <a href="#catalogo" aria-label="Ir para o catálogo">
            ↓
          </a>
        </div>
        <section id="catalogo" className="catalog">
          <div className="section-top">
            <div>
              <span className="eyebrow">O SEU ESTILO COMEÇA AQUI</span>
              <h2>Explore a coleção.</h2>
            </div>
            <span id="resultCount">
              {visibleProducts.length} peças{onlyFavorites ? ' favoritas' : ''}
            </span>
          </div>
          <div className="toolbar">
            <div className="filters" aria-label="Categorias">
              <button
                className={category === 'Todos' ? 'active' : ''}
                onClick={() => setCategory('Todos')}
              >
                Todos
              </button>
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? 'active' : ''}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <select
              aria-label="Ordenar produtos"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="featured">Destaques</option>
              <option value="az">Nome: A–Z</option>
            </select>
          </div>
          {searchOpen && (
            <div id="searchPanel">
              <input
                autoFocus
                type="search"
                placeholder="O que você procura?"
                aria-label="Buscar produtos"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button onClick={() => setSearch('')}>Limpar</button>
            </div>
          )}
          <div id="products" className="grid">
            {visibleProducts.length ? (
              visibleProducts.map((product) => (
                <article className="card" key={product.id}>
                  <div className="product-image">
                    <button
                      className="open-product"
                      aria-label={`Ver ${product.name}`}
                      onClick={() => openProduct(product)}
                    >
                      <img loading="lazy" src={`/assets/${product.image}.jpg`} alt={product.name} />
                    </button>
                    {product.tag && <span className="product-tag">{product.tag}</span>}
                    <button
                      className="favorite"
                      aria-label={`Favoritar ${product.name}`}
                      aria-pressed={favorites.includes(product.id)}
                      onClick={() =>
                        setFavorites((current) =>
                          current.includes(product.id)
                            ? current.filter((id) => id !== product.id)
                            : [...current, product.id],
                        )
                      }
                    >
                      {favorites.includes(product.id) ? '♥' : '♡'}
                    </button>
                  </div>
                  <div className="card-info">
                    <div>
                      <h3>
                        <button onClick={() => openProduct(product)}>{product.name}</button>
                      </h3>
                      <p>
                        {product.category} / {product.colors[0]}
                      </p>
                    </div>
                    <span>Valor sob consulta</span>
                  </div>
                  <div className="swatches">
                    <i />
                  </div>
                </article>
              ))
            ) : (
              <p className="empty">
                Nenhuma peça encontrada. Experimente outra categoria ou busca.
              </p>
            )}
          </div>
          <div className="demo-note">
            CATÁLOGO DIGITAL · Nomes, opções e disponibilidade sujeitos à confirmação da loja.
          </div>
        </section>
        <section className="collection-story">
          <div>
            <span className="eyebrow">O ESSENCIAL, EM CADA ESCOLHA</span>
            <h2>
              Seu cotidiano.
              <br />
              Sua coleção.
            </h2>
            <p>Tons que se encontram. Peças que acompanham você.</p>
            <a className="button" href="#catalogo">
              Conhecer as peças ↗
            </a>
          </div>
          <img
            src="/assets/p0.jpg"
            alt="Seleção de camisetas CUPER STORE em uma arara"
            loading="lazy"
          />
        </section>
        <section id="universo" className="universe">
          <div className="universe-photo">
            <img src="/assets/p20.jpg" alt="Modelo usando óculos CUPER STORE" loading="lazy" />
          </div>
          <div className="universe-copy">
            <span className="eyebrow">O UNIVERSO CUPER STORE</span>
            <h2>
              Menos ruído.
              <br />
              Mais presença.
            </h2>
            <p>
              Entre o claro e o escuro, existe espaço para ser você. Uma seleção de formas, tons e
              detalhes que acompanha o seu cotidiano.
            </p>
            <a
              href="https://www.instagram.com/cuperstoreofficial/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Acompanhe no Instagram ↗
            </a>
          </div>
        </section>
        <section className="closing">
          <span className="eyebrow">FEITO DE ESCOLHAS</span>
          <h2>Encontre o seu essencial.</h2>
          <a href="#catalogo" className="button">
            Voltar à coleção ↗
          </a>
        </section>
      </main>
      <footer className="premium-footer" id="contato">
        <div className="footer-main">
          <div className="footer-copy">
            <span className="footer-kicker">CONTATO & LOCALIZAÇÃO</span>
            <h2>
              Venha nos
              <br />
              conhecer.
            </h2>
            <p>Encontre seu estilo de perto. Visite nossa loja e descubra a coleção CUPER STORE.</p>
            <div className="footer-contact">
              <span>FALE CONOSCO</span>
              <a
                href={`https://wa.me/${WHATSAPP}?text=Oi%2C%20gostaria%20de%20ver%20um%20produto`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp · (64) 99241-1217 ↗
              </a>
              <a
                href="https://www.instagram.com/cuperstoreofficial/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram · @cuperstoreofficial ↗
              </a>
            </div>
          </div>
          <div className="footer-map">
            <div className="map-frame">
              <a
                className="map-image-link"
                href="https://maps.app.goo.gl/6qYGobpEKTQLCGkg7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir localização da CUPER STORE no Google Maps"
              >
                <img
                  src="/assets/mapa-localizacao.png"
                  alt="Mapa da localização da CUPER STORE em Itumbiara"
                  width="633"
                  height="384"
                />
              </a>
              <a
                className="map-open"
                href="https://maps.app.goo.gl/6qYGobpEKTQLCGkg7"
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir no Maps ↗
              </a>
            </div>
            <div className="map-info">
              <span>LOJA FÍSICA / ITUMBIARA — GO</span>
              <h3>CUPER STORE</h3>
              <p>
                Av. Adoniro Martins Andrade, 66 · St. Central
                <br />
                Itumbiara — GO, 75503-280
              </p>
              <a
                href="https://maps.app.goo.gl/6qYGobpEKTQLCGkg7"
                target="_blank"
                rel="noopener noreferrer"
              >
                GOOGLE MAPS ↗
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="brand" href="#inicio">
            <img className="logo" src="/assets/logo.png" alt="CUPER STORE" />
          </a>
          <p>Estilo que marca presença.</p>
          <div className="footer-nav">
            <a href="#catalogo">Coleção</a>
            <a href="#universo">Sobre</a>
            <a href="#contato">Contato</a>
          </div>
          <small>
            © {new Date().getFullYear()} CUPER STORE. Todos os direitos reservados.
            <br />
            <span className="footer-legal">Cuper Store LTDA · CNPJ: 44.769.973/0001-65</span>
          </small>
        </div>
      </footer>
      <ProductModal
        product={selected}
        dialogRef={productDialog}
        onClose={() => setSelected(null)}
        onAdd={addToBag}
      />
      <BagModal
        items={bag}
        dialogRef={bagDialog}
        onChangeQuantity={(index, delta) =>
          setBag((current) =>
            current
              .map((item, itemIndex) =>
                itemIndex === index ? { ...item, qty: Math.min(99, item.qty + delta) } : item,
              )
              .filter((item) => item.qty > 0),
          )
        }
        onRemove={(index) =>
          setBag((current) => current.filter((_, itemIndex) => itemIndex !== index))
        }
      />
      <div id="toast" role="status" className={toast ? 'visible' : ''}>
        {toast}
      </div>
      <a
        className="floating"
        href={`https://wa.me/${WHATSAPP}?text=Oi%2C%20gostaria%20de%20ver%20um%20produto`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale pelo WhatsApp"
      >
        <WhatsAppIcon />
      </a>
    </div>
  )
}
