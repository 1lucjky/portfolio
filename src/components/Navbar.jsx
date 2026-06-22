import { useState, useEffect } from 'react'
import './Navbar.css'

const navItems = [
  { label: '首页', href: '#hero' },
  { label: '个人经历', href: '#experience' },
  { label: '精选项目', href: '#projects' },
  { label: '个人优势', href: '#strengths' },
  { label: '联系我', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = navItems.map(item => item.href.slice(1))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 200) { setActive('#' + id); break }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={'navbar' + (scrolled ? ' scrolled' : '')}>
      <div className="navbar-inner container">
        <a href="#hero" className="navbar-logo">
          <span className="logo-mark">JK</span>
          <span className="logo-text">蒋康</span>
        </a>
        <div className="navbar-links">
          {navItems.map(item => (
            <a key={item.href} href={item.href} className={'nav-link' + (active === item.href ? ' active' : '')}>{item.label}</a>
          ))}
        </div>
        <a href="#contact" className="nav-cta">开始合作</a>
      </div>
    </nav>
  )
}