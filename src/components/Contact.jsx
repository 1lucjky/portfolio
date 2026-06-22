import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-bg">
        <div className="contact-grid" />
        <div className="contact-glow glow-1" />
        <div className="contact-glow glow-2" />
      </div>
      <div className="contact-content container">
        <div className="contact-left">
          <div className="section-label" style={{ color: 'rgba(255,255,255,0.6)' }}><span style={{ background: 'rgba(255,255,255,0.3)' }} />联系我</div>
          <h2 className="contact-heading">一起创造<br />有影响力的营销</h2>
          <p className="contact-desc">无论是品牌合作、实习机会还是创意交流，我都期待与您沟通。作为应届毕业生，我充满热情与活力，渴望在实战中持续成长。</p>
          <div className="contact-info">
            <a href="tel:19886324645" className="contact-link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>19886324645</a>
            <a href="mailto:1918436605@qq.com" className="contact-link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>1918436605@qq.com</a>
          </div>
        </div>
        <div className="contact-right">
          <div className="contact-card">
            <div className="contact-card-header">
              <div className="contact-avatar">蒋</div>
              <div><h3>蒋康</h3><p>市场营销 · 应届毕业生</p></div>
            </div>
            <div className="contact-card-body">
              <div className="contact-stat"><span className="stat-value">广东药科大学</span><span className="stat-label">教育背景</span></div>
              <div className="contact-stat"><span className="stat-value">市场营销</span><span className="stat-label">专业</span></div>
            </div>
            <a href="tel:19886324645" className="contact-card-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>致电联系</a>
          </div>
        </div>
      </div>
      <div className="contact-footer">
        <div className="container contact-footer-inner">
          <p>&copy; 2026 蒋康 · 个人作品集</p>
          <p>Built with passion for marketing</p>
        </div>
      </div>
    </section>
  )
}