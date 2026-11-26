import { useEffect } from 'react'
import './Sidebar.css'

interface SidebarProps {
  id: string
  isOpen: boolean
  onClose: () => void
}

function Sidebar({ id, isOpen, onClose }: SidebarProps) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <aside
      id={id}
      className={`sidebar${isOpen ? ' sidebar--open' : ''}`}
      aria-label="Menú lateral"
      aria-hidden={!isOpen}
      inert={!isOpen}
    />
  )
}

export default Sidebar
