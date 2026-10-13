interface Sponsor {
  name: string
  category: string
  tag: string
  placeholderCode: string
}

const SPONSORS: Sponsor[] = [
  {
    name: 'Symbiosis Institute of Technology (SIT)',
    category: 'Host University, Research & Workshop Facility',
    tag: 'INSTITUTIONAL // PATRON',
    placeholderCode: 'SIT_PUNE',
  },
  {
    name: 'WWR Alumni Network (Since 2013)',
    category: 'Formula Student Mentorship & Career Guidance',
    tag: 'ALUMNI // LEGACY',
    placeholderCode: 'WWR_ALUMNI',
  },
  {
    name: 'Faculty Advisory Board',
    category: 'Department of Mechanical & Robotics Engineering',
    tag: 'ACADEMIC // MENTORS',
    placeholderCode: 'FACULTY_ADV',
  },
  {
    name: 'Advanced Composites & Pre-preg Lab',
    category: 'Lightweight Carbon Bodywork & Aerodynamics',
    tag: 'MATERIALS // COMPOSITES',
    placeholderCode: 'CARBON_AERO',
  },
  {
    name: 'Precision CNC & Machining Collaborators',
    category: 'Custom Formula Backplate & Upright Fabrication',
    tag: 'MANUFACTURING',
    placeholderCode: 'CNC_MACHINING',
  },
  {
    name: 'KTM RC 390 Powertrain & ECU Partners',
    category: 'Engine Tuning, Dyno Calibration & CAN-Bus',
    tag: 'POWERTRAIN',
    placeholderCode: 'KTM_RC390',
  },
]

export default function SponsorsSection() {
  return (
    <section id="sponsors" className="sponsors-section" aria-label="Sponsors and Partners">
      <div className="sponsors-container">
        {/* Header */}
        <div className="sponsors-header">
          <div className="sponsors-eyebrow">
            <span className="live-dot" />
            <span className="eyebrow-text">TECHNICAL ALLIANCES & COLLABORATORS</span>
          </div>
          <h2 className="sponsors-title">
            PARTNERS & <span className="title-red">SPONSORS</span>
          </h2>
          <p className="sponsors-subtitle">
            Supported by industry leaders in precision engineering, composites manufacturing, and computational simulation software.
          </p>
        </div>

        {/* Sponsor Grid */}
        <div className="sponsors-grid">
          {SPONSORS.map((s) => (
            <div key={s.placeholderCode} className="sponsor-card glass">
              <div className="sponsor-card-top">
                <span className="sponsor-tag">{s.tag}</span>
                <span className="sponsor-code">{s.placeholderCode}</span>
              </div>

              <div className="sponsor-logo-box">
                <div className="sponsor-emblem-placeholder">
                  <span className="sponsor-box-icon">🤝</span>
                  <span className="sponsor-brand-text">{s.name}</span>
                </div>
              </div>

              <div className="sponsor-category">{s.category}</div>
            </div>
          ))}
        </div>

        {/* Sponsor Support Note */}
        <div className="sponsor-pitch glass">
          <div className="sponsor-pitch-text">
            <h3>INTERESTED IN BACKING WWR FOR THE 2026/2027 CAMPAIGN?</h3>
            <p>
              Partner with aspiring engineers building championship-calibre race vehicles. Direct access to top engineering talent, brand placement on car livery and race suits, and trackside visibility.
            </p>
          </div>
          <a
            href="mailto:wwr@sitpune.edu.in"
            className="sponsor-contact-btn"
            onClick={(e) => {
              e.preventDefault()
              alert('WWR Student Chapter Inquiries: wwr@sitpune.edu.in (Symbiosis Institute of Technology, Pune)')
            }}
          >
            CONNECT WITH WWR ➔
          </a>
        </div>
      </div>
    </section>
  )
}
