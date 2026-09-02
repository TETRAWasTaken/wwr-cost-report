import { useActiveSceneIndex } from '../../hooks/useActiveScene'

interface NavItem {
  id: string
  label: string
}

interface Props {
  items: NavItem[]
}

export default function SectorNav({ items }: Props) {
  const activeIndex = useActiveSceneIndex()

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="sector-nav" aria-label="Sector navigation">
      {items.map((item, i) => (
        <button
          key={item.id}
          className={`sector-nav__dot ${i === activeIndex ? 'is-active' : ''}`}
          onClick={() => scrollTo(item.id)}
          aria-current={i === activeIndex}
        >
          <span className="sector-nav__index">{String(i + 1).padStart(2, '0')}</span>
          <span className="sector-nav__label">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}
