import BorderGlow from './BorderGlow'
import './Projects.css'

const projectIcons = {
  medical: (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-svg-icon">
      <circle cx="40" cy="40" r="36" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <circle cx="40" cy="40" r="28" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <path d="M40 24v32M24 40h32" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="40" cy="40" r="6" fill="rgba(255,255,255,0.25)" />
    </svg>
  ),
  campus: (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-svg-icon">
      <circle cx="40" cy="40" r="36" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <rect x="28" y="38" width="24" height="22" rx="2" stroke="white" strokeWidth="2.5" fill="rgba(255,255,255,0.1)" />
      <path d="M28 38l12-14 12 14" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="36" y="48" width="8" height="12" rx="1" fill="rgba(255,255,255,0.3)" />
      <circle cx="40" cy="28" r="4" fill="rgba(255,255,255,0.2)" />
    </svg>
  ),
  labor: (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-svg-icon">
      <circle cx="40" cy="40" r="36" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <path d="M30 48c-2-2-4-5-4-8s2-6 4-8l12 12-12 4z" stroke="white" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="42" y="30" width="14" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="42" y="40" width="14" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
      <rect x="42" y="50" width="14" height="6" rx="3" fill="rgba(255,255,255,0.15)" />
      <circle cx="26" cy="40" r="3" fill="rgba(255,255,255,0.2)" />
    </svg>
  ),
  drink: (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="project-svg-icon">
      <circle cx="40" cy="40" r="36" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <path d="M28 18h24l-4 42c-2 14-14 14-16 0l-4-42z" stroke="white" strokeWidth="2.5" fill="rgba(255,255,255,0.08)" strokeLinejoin="round" />
      <path d="M36 30c0 0 2 4 4 4 2 0 4-4 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <line x1="52" y1="18" x2="56" y2="14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="58" cy="10" r="3" fill="rgba(255,255,255,0.3)" />
      <circle cx="22" cy="20" r="2" fill="rgba(255,255,255,0.15)" />
    </svg>
  ),
}

const dotsSets = [
  [
    { top: '15%', left: '10%', w: 8, h: 8, o: 0.15 },
    { top: '25%', right: '15%', w: 6, h: 6, o: 0.12 },
    { bottom: '30%', left: '20%', w: 10, h: 10, o: 0.08 },
    { top: '60%', right: '10%', w: 5, h: 5, o: 0.1 },
  ],
  [
    { top: '20%', right: '12%', w: 8, h: 8, o: 0.15 },
    { top: '50%', left: '8%', w: 6, h: 6, o: 0.12 },
    { bottom: '20%', right: '25%', w: 10, h: 10, o: 0.08 },
    { top: '65%', left: '18%', w: 5, h: 5, o: 0.1 },
  ],
  [
    { bottom: '25%', right: '18%', w: 8, h: 8, o: 0.15 },
    { top: '30%', left: '14%', w: 6, h: 6, o: 0.12 },
    { top: '55%', right: '8%', w: 10, h: 10, o: 0.08 },
    { top: '70%', left: '28%', w: 5, h: 5, o: 0.1 },
  ],
  [
    { top: '12%', right: '10%', w: 8, h: 8, o: 0.15 },
    { top: '40%', left: '10%', w: 6, h: 6, o: 0.12 },
    { bottom: '18%', right: '20%', w: 10, h: 10, o: 0.08 },
    { top: '65%', left: '22%', w: 5, h: 5, o: 0.1 },
  ],
]

const patterns = [
  'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.06) 0%, transparent 50%),radial-gradient(circle at 80% 20%, rgba(255,255,255,0.04) 0%, transparent 50%)',
  'radial-gradient(circle at 80% 80%, rgba(255,255,255,0.06) 0%, transparent 50%),radial-gradient(circle at 20% 20%, rgba(255,255,255,0.04) 0%, transparent 50%)',
  'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.06) 0%, transparent 50%),radial-gradient(circle at 30% 70%, rgba(255,255,255,0.04) 0%, transparent 50%)',
  'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.06) 0%, transparent 50%),radial-gradient(circle at 30% 60%, rgba(255,255,255,0.04) 0%, transparent 50%)',
]

const projects = [
  { title: '尤卓尔 × 大参林联合活动', subtitle: '品牌营销 · 活动策划', desc: '主导津药药业旗下尤卓尔品牌与大参林连锁药店的联合活动策划与落地执行，当日拉动销量大幅增长，超额完成活动目标。', tags: ['活动策划', '品牌推广', '终端执行', '数据分析'], gradient: 'linear-gradient(135deg,#4f46e5,#7c3aed)', icon: projectIcons.medical, dots: dotsSets[0], pattern: patterns[0] },
  { title: '校园公共空间改造项目', subtitle: '项目管理 · 校园实践', desc: '主导校园公共空间改造项目，与学校相关部门协商合作，制定落地方案并推动执行，有效提升了校园公共区域的使用体验。', tags: ['项目统筹', '多方沟通', '方案落地', '空间设计'], gradient: 'linear-gradient(135deg,#0ea5e9,#2563eb)', icon: projectIcons.campus, dots: dotsSets[1], pattern: patterns[1] },
  { title: '五一工友关怀系列活动', subtitle: '公益活动 · 活动策划', desc: '策划并执行"五一工友关怀"系列活动，负责流程设计、资源协调与现场执行，锻炼了项目统筹与跨部门沟通能力。', tags: ['公益活动', '流程设计', '资源协调', '现场执行'], gradient: 'linear-gradient(135deg,#f59e0b,#d97706)', icon: projectIcons.labor, dots: dotsSets[2], pattern: patterns[2] },
  { title: '主题饮品促销策划', subtitle: '营销策划 · 蜜雪冰城', desc: '结合节日热点设计主题饮品促销方案，参与门店活动策划与执行，有效拉动销售增长，提升品牌在年轻群体中的认知度。', tags: ['促销策划', '节日营销', '品牌推广', '执行落地'], gradient: 'linear-gradient(135deg,#ec4899,#db2777)', icon: projectIcons.drink, dots: dotsSets[3], pattern: patterns[3] },
]

const courses = ['市场营销学', '消费者行为学', '市场调研', '品牌管理', '广告学', '电子商务', 'ERP沙盘管理', '财务管理']

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-label">精选项目</div>
        <h2 className="section-title">代表作品与实践</h2>
        <p className="section-subtitle">在校期间主导或参与的重要项目，涵盖品牌营销、活动策划与校园实践。</p>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <BorderGlow
              key={i}
              backgroundColor="#ffffff"
              borderRadius={24}
              glowRadius={15}
              glowIntensity={2}
              edgeSensitivity={30}
              coneSpread={25}
              animated
              colors={['#c084fc', '#f472b6', '#38bdf8']}
            >
              <div className="project-card" style={{ animationDelay: i * 0.12 + 's' }}>
                <div className="project-visual" style={{ background: project.gradient }}>
                  <div className="project-pattern" style={{ backgroundImage: project.pattern }} />
                  {project.dots.map((d, j) => (
                    <div
                      key={j}
                      className="project-dot"
                      style={{
                        top: d.top, left: d.left, right: d.right, bottom: d.bottom,
                        width: d.w, height: d.h,
                        background: 'rgba(255,255,255,' + d.o + ')',
                      }}
                    />
                  ))}
                  {project.icon}
                  <div className="project-visual-shine" />
                </div>
                <div className="project-info">
                  <span className="project-subtitle">{project.subtitle}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>
                  <div className="project-tags">{project.tags.map((tag, j) => <span key={j} className="project-tag">{tag}</span>)}</div>
                </div>
              </div>
            </BorderGlow>
          ))}
        </div>
        <div className="courses-section">
          <h3 className="courses-heading">主修课程</h3>
          <div className="courses-grid">{courses.map((course, i) => <div key={i} className="course-chip"><span className="course-dot" />{course}</div>)}</div>
        </div>
      </div>
    </section>
  )
}
