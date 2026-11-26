import { useState, type ReactNode } from 'react'
import Header from './Header/Header.tsx'
import Sidebar from './Sidebar/Sidebar.tsx'
import './Layout.css'

const SIDEBAR_ID = 'app-sidebar'

interface LayoutProps {
  children?: ReactNode
}

function Layout({ children }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => setIsSidebarOpen((isOpen) => !isOpen)
  const closeSidebar = () => setIsSidebarOpen(false)

  return (
    <div className="layout">
      <Header
        isSidebarOpen={isSidebarOpen}
        sidebarId={SIDEBAR_ID}
        onToggleSidebar={toggleSidebar}
      />
      <Sidebar id={SIDEBAR_ID} isOpen={isSidebarOpen} onClose={closeSidebar} />
      <main className="layout__content">{children}</main>
    </div>
  )
}

export default Layout
