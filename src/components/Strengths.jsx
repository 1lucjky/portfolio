import BorderGlow from './BorderGlow'
import './Strengths.css'

const strengths = [
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
    title: 'AI工具深度应用', desc: '熟练掌握Codex等主流AI工具，深度融入日常工作流，显著提升信息处理与内容产出效率。',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>,
    title: '视频内容创作', desc: '熟练使用Premiere Pro、剪映等视频剪辑工具，独立完成营销素材的剪辑与品牌内容产出。',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>,
    title: '网感与学习能力', desc: '对热点内容与社会化传播敏感，能快速理解社区文化并融入实践，具备快速学习新知识的能力。',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    title: '沟通协调与项目推动', desc: '具备良好的跨部门协作意识，能够高效联动产品、运营等多方资源，推动项目有序落地。',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>,
    title: '自驱力与结果导向', desc: '内在驱动力强，勇于接受挑战，能在快节奏环境中保持稳定输出，对工作成果负责。',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    title: '活动策划与执行', desc: '多次主导活动策划与落地执行，涵盖品牌联合活动、校园赛事、公益项目，具备全流程实操经验。',
  },
]

export default function Strengths() {
  return (
    <section id="strengths" className="section strengths">
      <div className="container">
        <div className="section-label">个人优势</div>
        <h2 className="section-title">核心能力</h2>
        <p className="section-subtitle">在营销实践与校园项目中积累的多元化能力，驱动品牌增长与项目成功。</p>
        <div className="strengths-grid">
          {strengths.map((s, i) => (
            <BorderGlow
              key={i}
              backgroundColor="#f8f9fb"
              borderRadius={16}
              glowRadius={15}
              glowIntensity={2}
              edgeSensitivity={30}
              coneSpread={25}
              animated
              colors={['#c084fc', '#f472b6', '#38bdf8']}
            >
              <div className="strength-card" style={{ animationDelay: i * 0.08 + 's' }}>
                <div className="strength-icon">{s.icon}</div>
                <h3 className="strength-title">{s.title}</h3>
                <p className="strength-desc">{s.desc}</p>
              </div>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  )
}
