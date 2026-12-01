import { useState, useEffect } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import DocViewer from './components/DocViewer'
import TableOfContents from './components/TableOfContents'
import SearchModal from './components/SearchModal'
import { modulesData } from './data/modulesData'
import { courseMaterialsData } from './data/courseMaterialsData'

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
    const blockCodeCopy = (e) => {
      const target = e.target
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return
      }
      e.preventDefault()
      if (e.clipboardData) {
        e.clipboardData.setData('text/plain', '')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('copy', blockCodeCopy)
    document.addEventListener('cut', blockCodeCopy)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('copy', blockCodeCopy)
      document.removeEventListener('cut', blockCodeCopy)
    }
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

    if (activeDocId.startsWith('materi-')) {
      const matNumber = parseInt(activeDocId.replace('materi-', ''), 10)
      const materi = courseMaterialsData.find(m => m.id === matNumber)
      if (!materi) return []

      const items = [
        { id: 'ringkasan-materi', number: '•', title: 'Ringkasan Materi' }
      ]
      if (materi.sections && materi.sections.length > 0) {
        materi.sections.forEach((sec, idx) => {
          const match = sec.title && sec.title.match(/^(\d+)\.\s*(.+)$/)
          items.push({
            id: sec.id || `bagian-${idx}`,
            number: match ? match[1] : String(idx + 1),
            title: match ? match[2] : (sec.title || `Bagian ${idx + 1}`)
          })
        })
      }
      return items
    }

    if (activeDocId === 'introduction') {
      return [
        { id: 'materi-kuliah', number: '1', title: `Materi Kuliah (${courseMaterialsData.length} Topik)` },
        { id: 'gambaran-besar', number: '2', title: 'Gambaran Besar & Alur Layar' },
        { id: 'peta-file', number: '3', title: 'Peta File Wisata Candi' },
        { id: 'alur-praktikum', number: '4', title: `Praktikum (${modulesData.length} Modul)` }
      ]
    }

    return []
  }

  const searchIndex = [
    {
      id: 'introduction',
      category: 'Pengenalan',
      title: 'Peta Materi Kuliah & Proyek Wisata Candi (Flutter)',
      description: 'Daftar 10 topik Materi Kuliah dan 10 modul Praktikum Proyek Wisata Candi'
    },
    ...courseMaterialsData.map(mat => ({
      id: `materi-${mat.id}`,
      category: mat.category || 'Materi Kuliah',
      title: `Materi ${mat.id}: ${mat.title}`,
      description: mat.subtitle || mat.description?.slice(0, 80) || ''
    })),
    ...modulesData.map(m => ({
      id: `modul-${m.id}`,
      category: m.category || 'Wisata Candi',
      title: `Modul ${m.id}: ${m.title}`,
      description: m.subtitle || m.file || m.description?.slice(0, 80) || ''
    }))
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
          materials={courseMaterialsData}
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
