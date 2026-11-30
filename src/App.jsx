import { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DocViewer from './components/DocViewer'
import TableOfContents from './components/TableOfContents'
import SearchModal from './components/SearchModal'
import { modulesData } from './data/modulesData'

function App() {
  const [activeDocId, setActiveDocId] = useState('introduction')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('site-theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('site-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  const getTocItems = () => {
    if (activeDocId.startsWith('modul-')) {
      const modulNumber = parseInt(activeDocId.replace('modul-', ''), 10)
      const modul = modulesData.find(m => m.id === modulNumber)
      if (!modul) return []

      let currentNumber = 1
      const items = [
        { id: 'fokus-file', number: `${currentNumber++}`, title: 'Fokus & File' }
      ]

      if (modul.concepts && modul.concepts.length > 0) {
        items.push({
          id: 'langkah-pengerjaan',
          number: `${currentNumber++}`,
          title: modul.conceptsTitle || 'Langkah Pengerjaan',
          subsections: modul.concepts
            .filter(c => c.title)
            .map((c, idx) => ({
              id: c.id || `langkah-${idx}`,
              title: c.title
            }))
        })
      }
      if (modul.files && modul.files.length > 0) {
        items.push({
          id: 'kode-utuh',
          number: `${currentNumber++}`,
          title: 'Kode Utuh File',
          subsections: modul.files.map(f => ({
            id: `file-${f.file.replace(/[^a-zA-Z0-9]/g, '-')}`,
            title: f.file.split('/').pop()
          }))
        })
      }
      if (modul.result) {
        items.push({
          id: 'hasil-akhir',
          number: `${currentNumber++}`,
          title: 'Hasil Akhir Modul'
        })
      }
      return items
    }

    if (activeDocId === 'introduction') {
      return [
        { id: 'gambaran-besar', number: '1', title: 'Gambaran Besar & Alur Layar' },
        { id: 'peta-file', number: '2', title: 'Peta Lengkap File Proyek' },
        { id: 'alur-praktikum', number: '3', title: `Urutan Pengerjaan (${modulesData.length} Modul)` }
      ]
    }

    if (activeDocId === 'deploy') {
      return [
        { id: 'vercel-json', number: '1', title: 'Konfigurasi vercel.json' },
        { id: 'metode-github', number: '2', title: 'Metode A: Deploy via GitHub' },
        { id: 'metode-cli', number: '3', title: 'Metode B: Deploy via Vercel CLI' }
      ]
    }

    return []
  }

  const searchIndex = [
    {
      id: 'introduction',
      category: 'Pengenalan',
      title: 'Pengenalan Modul Wisata Candi (Flutter)',
      description: 'Capaian pembelajaran dan daftar modul Pemrograman Aplikasi Bergerak'
    },
    ...modulesData.map(m => ({
      id: `modul-${m.id}`,
      category: m.category || 'Wisata Candi',
      title: `Modul ${m.id}: ${m.title}`,
      description: m.subtitle || m.file || m.description?.slice(0, 80) || ''
    })),
    {
      id: 'deploy',
      category: 'Deployment',
      title: 'Panduan Deploy Website Modul ke Vercel',
      description: 'Konfigurasi vercel.json dan langkah deploy via GitHub atau Vercel CLI'
    }
  ]

  return (
    <div className="app-shell">
      <Header
        onToggleSidebar={() => setSidebarOpen(prev => !prev)}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="docs-layout-container">
        <Sidebar
          activeDocId={activeDocId}
          onSelectDoc={(id) => {
            setActiveDocId(id)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          modules={modulesData}
        />

        <DocViewer
          activeDocId={activeDocId}
          onSelectDoc={(id) => {
            setActiveDocId(id)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        />

        <TableOfContents items={getTocItems()} />
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectDoc={(id) => {
          setActiveDocId(id)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        searchIndex={searchIndex}
      />
    </div>
  )
}

export default App
