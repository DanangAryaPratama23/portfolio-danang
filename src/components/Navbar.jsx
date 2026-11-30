import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import logo from '../assets/Logo.png'

const menuItems = ['home', 'education', 'skills', 'experience', 'projects']

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150 // offset tinggi navbar
      let current = menuItems[0]

      for (const item of menuItems) {
        const el = document.getElementById(item)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= scrollPos) {
          current = item
        }
      }

      setActiveSection(current)
    }

    handleScroll() // set initial saat mount
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  // helper biar konsisten
  const desktopLinkClass = (item) => {
    const isActive = activeSection === item
    return `relative capitalize text-lg transition duration-300 ${
      isActive
        ? 'text-yellow-400'
        : 'text-slate-300 hover:text-yellow-400'
    }`
  }

  const mobileLinkClass = (item) => {
    const isActive = activeSection === item
    return `capitalize text-lg transition duration-300 ${
      isActive
        ? 'text-yellow-400'
        : 'text-slate-300 hover:text-yellow-400'
    }`
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="w-14 h-14 object-contain" />
          <span className="text-3xl font-bold text-yellow-400">Dann</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={desktopLinkClass(item)}
            >
              {item}

              {/* garis bawah tetap biru */}
              <span
                className={`absolute left-0 -bottom-2 h-[2px] bg-blue-400 transition-all duration-300 ${
                  activeSection === item ? 'w-full' : 'w-0'
                }`}
              ></span>
            </a>
          ))}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-white"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 border-t border-slate-900' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-6 bg-slate-950/95 backdrop-blur-xl">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              onClick={() => setMenuOpen(false)}
              className={mobileLinkClass(item)}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar