import './Header.css'

interface HeaderProps {
  isSidebarOpen: boolean
  sidebarId: string
  onToggleSidebar: () => void
}

function Header({ isSidebarOpen, sidebarId, onToggleSidebar }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__start">
        <span className="header__logo">Logo</span>
      </div>

      <div className="header__center">
        <button type="button" className="header__action">
          Acción
        </button>
      </div>

      <div className="header__end">
        <button
          type="button"
          className="header__menu-toggle"
          aria-label={isSidebarOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isSidebarOpen}
          aria-controls={sidebarId}
          onClick={onToggleSidebar}
        >
          <span className="header__menu-icon" aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}

export default Header
