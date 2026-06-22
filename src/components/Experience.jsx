import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-label">经历</div>
        <h2 className="section-title">教育 & 实践</h2>
        <div className="experience-grid">
          {/* Left: Profile Card (without the "蒋" avatar) */}
          <aside className="profile-card">
            <div className="profile-info">
              <h3 className="profile-name">蒋康</h3>
              <p className="profile-major">市场营销 · 应届毕业生</p>
              <div className="profile-contact">
                <div className="contact-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <span>1918436605@qq.com</span>
                </div>
                <div className="contact-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span>19886324645</span>
                </div>
              </div>
              <div className="profile-education">
                <h4>教育背景</h4>
                <p>广东药科大学 · 市场营销专业</p>
                <p className="profile-edu-period">2022.9 —— 2026.6</p>
              </div>
            </div>
          </aside>

          {/* Right: Timeline */}
          <div className="experience-content">
            <div className="timeline-item" style={{ animationDelay: '0s' }}>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="timeline-company">蜜雪冰城 | 暑期实习生</span>
                  <span className="timeline-period">2022.6 —— 2022.9</span>
                </div>
                <ul className="timeline-list">
                  <li>通过热情服务和精准沟通，提升顾客满意度与复购率，增强客户黏性。</li>
                  <li>参与门店促销活动策划与执行，结合节日热点推出主题饮品，有效拉动销售增长。</li>
                  <li>高峰期高效处理订单，日均制作饮品 200+ 杯，保持零投诉记录，展现良好的抗压与服务执行能力。</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item" style={{ animationDelay: '0.2s' }}>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="timeline-company">家教 | 补习老师</span>
                  <span className="timeline-period">2023.7 —— 2025.8</span>
                </div>
                <ul className="timeline-list">
                  <li>针对学生特点制定个性化教学方案，激发学习兴趣，培养自主学习能力。</li>
                  <li>定期与家长沟通学习进展，灵活调整教学策略，所辅导学生数学成绩平均提升 20 分。</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item" style={{ animationDelay: '0.4s' }}>
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-header">
                  <span className="timeline-company">津药药业科技有限公司 | 营销管培生</span>
                  <span className="timeline-period">2025.12 —— 2026.4</span>
                </div>
                <ul className="timeline-list">
                  <li>门店调研：深入线下零售终端，持续跟踪医药市场趋势与消费者行为，为后续营销工作积累一线洞察；</li>
                  <li>活动策划：主导尤卓尔品牌与大参林连锁药房的联合活动策划及落地执行，当日拉动尤卓尔销量大幅增长，圆满完成活动目标；</li>
                  <li>专业培训：参与津药药业天津系统培训，系统性学习产品知识、市场策略及终端推广技巧，补强专业营销能力。</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
