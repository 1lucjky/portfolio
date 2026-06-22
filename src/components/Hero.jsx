import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const canvasRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    let isVisible = true

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.3
        this.speedY = (Math.random() - 0.5) * 0.3
        this.opacity = Math.random() * 0.5 + 0.1
      }
      update() { this.x += this.speedX; this.y += this.speedY; if (this.x < 0 || this.x > canvas.width) this.speedX *= -1; if (this.y < 0 || this.y > canvas.height) this.speedY *= -1 }
      draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fillStyle = 'rgba(79,70,229,' + this.opacity + ')'; ctx.fill() }
    }

    const count = Math.min(80, Math.floor(canvas.width * canvas.height / 12000))
    particles = Array.from({ length: count }, () => new Particle())

    let mouseX = -1000, mouseY = -1000
    const onMouse = (e) => { mouseX = e.clientX; mouseY = e.clientY }
    window.addEventListener('mousemove', onMouse)

    const animate = () => {
      if (!isVisible) { animationId = requestAnimationFrame(animate); return }
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of particles) { p.update(); p.draw() }
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = 'rgba(79,70,229,' + (0.06 * (1 - dist / 120)) + ')'; ctx.stroke() }
        }
      }
      for (const p of particles) {
        const dx = p.x - mouseX; const dy = p.y - mouseY
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouseX, mouseY); ctx.strokeStyle = 'rgba(79,70,229,' + (0.08 * (1 - dist / 150)) + ')'; ctx.stroke() }
      }
      animationId = requestAnimationFrame(animate)
    }
    animate()

    // IntersectionObserver: stop heavy drawing when hero section is off-screen
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
    }, { threshold: 0 })
    observer.observe(section)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
      cancelAnimationFrame(animationId)
      observer.disconnect()
    }
  }, [])

  return (
    <section id="hero" className="hero" ref={sectionRef}>
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-overlay" />
      <div className="hero-content container">
        <div className="hero-badge">应届毕业生 · 市场营销</div>
        <h1 className="hero-title">你好，我是<span className="hero-name">蒋康</span></h1>
        <p className="hero-desc">热爱营销与创意内容的应届毕业生，擅长用数据洞察与AI工具驱动品牌增长。</p>
        <div className="hero-actions">
          <a href="#projects" className="hero-btn-primary">探索作品</a>
          <a href="#contact" className="hero-btn-secondary">联系我<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
        </div>
        
      </div>
    </section>
  )
}
