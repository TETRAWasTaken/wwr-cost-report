import logoImg from '../../assets/Text_RB_Logo.png'

interface TeamMember {
  role: string
  name: string
  division: string
  badge: string
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    role: 'Team Captain / Principal',
    name: 'Student Lead',
    division: 'Management & Strategy',
    badge: 'EXE',
  },
  {
    role: 'Chief Technical Officer',
    name: 'Technical Director',
    division: 'Vehicle Architecture',
    badge: 'TECH',
  },
  {
    role: 'Chassis & Safety Lead',
    name: 'Chassis Engineer',
    division: 'Spaceframe & Impact Structure',
    badge: 'FRAME',
  },
  {
    role: 'Powertrain & Calibration Lead',
    name: 'Powertrain Specialist',
    division: 'KTM RC 390 & ECU Calibration',
    badge: 'POWER',
  },
  {
    role: 'Aerodynamics & CFD Lead',
    name: 'Aerodynamics Specialist',
    division: 'Lightweight Bodywork & Aero',
    badge: 'AERO',
  },
  {
    role: 'Vehicle Dynamics Lead',
    name: 'Dynamics Engineer',
    division: 'Suspension, Steering & Backplate',
    badge: 'DYN',
  },
  {
    role: 'Primary Race Driver',
    name: 'Race Driver #19',
    division: 'Track Telemetry & Race Craft',
    badge: 'DRIVER',
  },
  {
    role: 'Reserve Driver & Data',
    name: 'Test Driver',
    division: 'Telemetry, Sensors & DAQ',
    badge: 'TEST',
  },
]

const HIGHLIGHTS = [
  {
    num: '01',
    title: 'SIT Pune Official Formula Student Team',
    desc: 'The official student chapter and competitive racing outfit representing Symbiosis Institute of Technology, Pune, Maharashtra on national and international stages.',
    tag: 'INSTITUTIONAL',
  },
  {
    num: '02',
    title: '25+ Multidisciplinary Student Engineers',
    desc: 'Currently a passionate squad of 25+ engineering students spanning all branches and academic years, united by a singular drive for motorsport perfection.',
    tag: 'TEAM STRENGTH',
  },
  {
    num: '03',
    title: 'Eleanor 3.0 & KTM RC 390 Powertrain',
    desc: 'Our flagship vehicle Eleanor 3.0 runs a high-performance KTM RC 390 engine and boasts one of the lightest bodyworks in the entire Indian Formula Student ecosystem.',
    tag: 'CURRENT CAR',
  },
  {
    num: '04',
    title: 'Best-In-Class Custom Backplate',
    desc: 'Brilliantly conceptualized and engineered by our team members to deliver benchmark torsional rigidity and load distribution for an open-wheel formula vehicle.',
    tag: 'INNOVATION',
  },
  {
    num: '05',
    title: 'Collaborative, Borderless Engineering',
    desc: 'We operate on a truly collaborative approach where every single member actively contributes hands-on regardless of designation, branch, or department.',
    tag: 'CULTURE',
  },
  {
    num: '06',
    title: 'Legacy Since 2013',
    desc: 'Established in 2013, WWR has grown over more than a decade through exceptional mentorship, dedicated SIT faculty guidance, and an actively engaged alumni network.',
    tag: 'EST. 2013',
  },
]

export default function TeamSection() {
  return (
    <section id="team" className="team-section" aria-label="WWR Student Chapter Information">
      <div className="team-container">
        {/* Header */}
        <div className="team-header">
          <div className="team-eyebrow">
            <span className="live-dot" />
            <span className="eyebrow-text">WWR STUDENT CHAPTER // SYMBIOSIS INSTITUTE OF TECHNOLOGY</span>
          </div>
          <h2 className="team-title">
            ABOUT <span className="title-red">WWR</span>
          </h2>
          <p className="team-subtitle">
            Formula Student Team of Symbiosis Institute of Technology, Pune, Maharashtra.
          </p>
        </div>

        {/* Official Logo Banner & Who Are We Showcase Card */}
        <div className="team-brand-showcase glass">
          <div className="brand-logo-area">
            <div className="brand-logo-mockup">
              <img
                src={logoImg}
                alt="Wrench Wielders Racing (WWR) Official Logo"
                className="brand-logo-image"
              />
              <div className="brand-logo-label">OFFICIAL STUDENT CHAPTER LOGO</div>
            </div>

            <div className="brand-spec-sheet">
              <div className="brand-spec-item">
                <span className="spec-k">CLUB / CHAPTER:</span>
                <span className="spec-v">WWR (Wrench Wielders Racing)</span>
              </div>
              <div className="brand-spec-item">
                <span className="spec-k">INSTITUTION:</span>
                <span className="spec-v">Symbiosis Institute of Technology (SIT), Pune</span>
              </div>
              <div className="brand-spec-item">
                <span className="spec-k">CURRENT CAR:</span>
                <span className="spec-v">Eleanor 3.0 (KTM RC 390)</span>
              </div>
              <div className="brand-spec-item">
                <span className="spec-k">FOUNDED:</span>
                <span className="spec-v">2013 &middot; 10+ Years of Racing</span>
              </div>
              <div className="brand-spec-item">
                <span className="spec-k">MEMBERSHIP:</span>
                <span className="spec-v">25+ Engineers Across All Branches</span>
              </div>
            </div>
          </div>

          <div className="brand-about-text">
            <h3>WHO ARE WE?</h3>
            <p>
              <strong>Wrench Wielders Racing (WWR)</strong> is the formula student team of <strong>Symbiosis Institute of Technology, Pune, Maharashtra</strong>. We are a team of budding engineering students from various streams. All of our cars are designed and developed right from the initial concept stage through to planning and construction, resulting in a fully functional and, most importantly, competitive race car.
            </p>
            <p>
              The goal is to conceptualize, design, manufacture and fabricate an open wheel open cockpit single seater race car that is capable of achieving optimal performance with custom built parts.
            </p>
            <p>
              A formula student vehicle enters competitions where its engineering excellence is judged on the basis of the engineering practices followed, the design ideologies and concepts utilised, practicality and the performance of the car.
            </p>
          </div>
        </div>

        {/* Highlights of the Club */}
        <div className="team-highlights-block">
          <div className="highlights-header">
            <div className="team-eyebrow">
              <span className="live-dot" />
              <span className="eyebrow-text">PILLARS OF EXCELLENCE</span>
            </div>
            <h3 className="highlights-title">
              HIGHLIGHTS OF THE <span className="title-red">CLUB</span>
            </h3>
          </div>

          <div className="highlights-grid">
            {HIGHLIGHTS.map((item) => (
              <div key={item.num} className="highlight-card glass">
                <div className="highlight-card-top">
                  <span className="highlight-num">{item.num} //</span>
                  <span className="highlight-tag">{item.tag}</span>
                </div>
                <h4 className="highlight-item-title">{item.title}</h4>
                <p className="highlight-item-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members / Divisions Grid */}
        <div className="team-grid-header">
          <div className="team-eyebrow">
            <span className="live-dot" />
            <span className="eyebrow-text">CROSS-DISCIPLINARY SQUAD</span>
          </div>
          <h3 className="highlights-title">
            STUDENT CHAPTER <span className="title-red">LEADERSHIP & DIVISIONS</span>
          </h3>
          <p className="team-subtitle">
            A collaborative structure where every team member contributes hands-on regardless of designation.
          </p>
        </div>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member, i) => (
            <div key={i} className="team-card glass">
              <div className="team-card-top">
                <div className="team-avatar-box">
                  <span className="avatar-initials">WWR</span>
                  <div className="avatar-scanline" />
                </div>
                <div className="team-card-badge">{member.badge}</div>
              </div>

              <div className="team-card-info">
                <div className="team-member-role">{member.role}</div>
                <div className="team-member-name">{member.name}</div>
                <div className="team-member-div">{member.division}</div>
                <div className="team-member-id">WWR // MEMBER 0{i + 1}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Milestone Stats */}
        <div className="team-milestones glass">
          <div className="milestone-box">
            <span className="milestone-number">2013</span>
            <span className="milestone-label">Established at SIT Pune</span>
          </div>
          <div className="milestone-box">
            <span className="milestone-number">25+</span>
            <span className="milestone-label">Active Student Engineers</span>
          </div>
          <div className="milestone-box">
            <span className="milestone-number">ELEANOR 3.0</span>
            <span className="milestone-label">Current Flagship (KTM RC 390)</span>
          </div>
          <div className="milestone-box">
            <span className="milestone-number">100%</span>
            <span className="milestone-label">Custom Built & In-House Fabricated</span>
          </div>
        </div>
      </div>
    </section>
  )
}
