
import { useState, useEffect } from 'react'
import './App.css'
import ThreeScene from './components/OrbitalScene.jsx'

const pipelineStages = [
  { name: 'Source', detail: 'GitHub', icon: '⌘', status: 'success' },
  { name: 'Build', detail: 'Maven', icon: '⚙', status: 'success' },
  { name: 'Test', detail: 'JUnit', icon: '✓', status: 'success' },
  { name: 'Security', detail: 'Trivy Scan', icon: '⬡', status: 'running' },
  { name: 'Deploy', detail: 'AWS EKS', icon: '🚀', status: 'pending' },
]

const metrics = [
  { label: 'Build Success', value: '24', change: '+12.5%', icon: '◈', color: 'purple' },
  { label: 'Deployments', value: '18', change: '+8.2%', icon: '⇧', color: 'blue' },
  { label: 'Security Score', value: '96%', change: '+4.6%', icon: '⬡', color: 'green' },
  { label: 'System Uptime', value: '99.9%', change: 'Stable', icon: '◉', color: 'orange' },
]

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [backendStatus, setBackendStatus] = useState('Checking...')

  // Automatically check the Spring Boot backend every 5 seconds
  useEffect(() => {
    const checkBackend = () => {
      fetch('http://localhost:8080/api/status')
        .then((response) => {
          if (!response.ok) {
            throw new Error('Backend unavailable')
          }
          return response.text()
        })
        .then((data) => setBackendStatus(data))
        .catch(() => setBackendStatus('Backend connection failed'))
    }

    checkBackend()

    const interval = setInterval(checkBackend, 5000)

    return () => clearInterval(interval)
  }, [])

  const pageHeading = (eyebrow, title, description) => (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )

  const isBackendOnline =
    backendStatus !== 'Checking...' &&
    backendStatus !== 'Backend connection failed'

  const overviewPage = (
    <>
      <section className="welcome-section">
        <div>
          <p className="eyebrow">YOUR DEVSECOPS CONTROL CENTER</p>
          <h2>Build. Secure. <span>Deploy.</span></h2>
          <p className="welcome-description">
            Monitor your delivery pipeline and infrastructure from one place.
          </p>
        </div>

        <div className="orb">
          <ThreeScene key="orbital-rings-v2" />
        </div>
      </section>

      <section className="metrics-grid">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <div className="metric-top">
              <span>{metric.label}</span>
              <span className={`metric-icon ${metric.color}`}>
                {metric.icon}
              </span>
            </div>
            <h3>{metric.value}</h3>
            <p>
              <span className="positive">↗ {metric.change}</span>
              <span className="muted"> vs last period</span>
            </p>
          </article>
        ))}
      </section>

      <section className="content-grid">
        <article className="panel pipeline-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">AUTOMATION WORKFLOW</p>
              <h3>CI/CD Pipeline</h3>
            </div>
            <span className="running-badge">● Demo workflow</span>
          </div>

          <p className="panel-description">
            Latest pipeline execution · Sample Build #24
          </p>

          <div className="pipeline-stages">
            {pipelineStages.map((stage, index) => (
              <div className="pipeline-stage" key={stage.name}>
                <div className={`stage-icon ${stage.status}`}>
                  {stage.icon}
                </div>
                <strong>{stage.name}</strong>
                <small>{stage.detail}</small>
                <span className={`stage-status ${stage.status}`}>
                  {stage.status === 'success'
                    ? 'Completed'
                    : stage.status === 'running'
                      ? 'Running'
                      : 'Waiting'}
                </span>
                {index !== pipelineStages.length - 1 && (
                  <div className={`stage-line ${stage.status}`}></div>
                )}
              </div>
            ))}
          </div>
        </article>

        <article className="panel health-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">INFRASTRUCTURE</p>
              <h3>System Health</h3>
            </div>
            <span className="health-icon">◉</span>
          </div>

          <div className="health-score">
            <div className="health-ring">
              <div>
                <strong>99%</strong>
                <small>Healthy</small>
              </div>
            </div>
          </div>

          <div className="health-row">
            <span>
              <i className="health-dot green-dot"></i> Application
            </span>
            <strong>Online</strong>
          </div>

          <div className="health-row">
            <span>
              <i className={`health-dot ${
                backendStatus === 'Checking...'
                  ? 'orange-dot'
                  : isBackendOnline
                    ? 'green-dot'
                    : 'orange-dot'
              }`}></i>
              Backend API
            </span>
            <strong>
              {backendStatus === 'Checking...'
                ? 'Checking...'
                : isBackendOnline
                  ? 'Online'
                  : 'Offline'}
            </strong>
          </div>

          <div className="health-row">
            <span>
              <i className="health-dot orange-dot"></i> Kubernetes
            </span>
            <strong>Pending setup</strong>
          </div>
        </article>
      </section>

      <section className="panel activity-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">PROJECT TIMELINE</p>
            <h3>Recent Activity</h3>
          </div>
          <span className="activity-label">DEMO DATA</span>
        </div>

        {[
          ['⌘', 'purple', 'Source code initialized', 'Git repository setup'],
          ['⚙', 'blue', 'Application build successful', 'Maven package generated'],
          ['✓', 'green', 'Frontend initialized', 'React + Vite development server'],
        ].map(([icon, color, title, detail]) => (
          <div className="activity-row" key={title}>
            <span className={`activity-symbol ${color}`}>{icon}</span>
            <div>
              <strong>{title}</strong>
              <small>{detail}</small>
            </div>
            <time>Completed</time>
          </div>
        ))}
      </section>
    </>
  )

  const pipelinePage = (
    <>
      {pageHeading(
        'AUTOMATION WORKFLOW',
        'CI/CD Pipeline',
        'Understand each stage of your automated software delivery process.'
      )}

      <section className="panel">
        <div className="panel-heading">
          <h3>Pipeline execution</h3>
          <span className="running-badge">● Demo workflow</span>
        </div>
        <div className="pipeline-stages pipeline-expanded">
          {pipelineStages.map((stage) => (
            <div className="pipeline-stage" key={stage.name}>
              <div className={`stage-icon ${stage.status}`}>
                {stage.icon}
              </div>
              <strong>{stage.name}</strong>
              <small>{stage.detail}</small>
              <span className={`stage-status ${stage.status}`}>
                {stage.status === 'success'
                  ? 'Completed'
                  : stage.status === 'running'
                    ? 'Running'
                    : 'Waiting'}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="metrics-grid">
        {[
          ['Source Control', 'Git'],
          ['Build Tool', 'Maven'],
          ['Testing', 'JUnit'],
          ['Deployment', 'AWS EKS'],
        ].map(([label, value]) => (
          <article className="metric-card" key={label}>
            <div className="metric-top">{label}</div>
            <h3 className="tool-value">{value}</h3>
            <p className="muted">Planned pipeline component</p>
          </article>
        ))}
      </section>
    </>
  )

  const deploymentsPage = (
    <>
      {pageHeading(
        'RELEASE MANAGEMENT',
        'Deployments',
        'Track application releases and deployment environments.'
      )}

      <section className="metrics-grid">
        <article className="metric-card">
          <div className="metric-top">Total releases</div>
          <h3>18</h3>
          <p className="muted">Sample value</p>
        </article>
        <article className="metric-card">
          <div className="metric-top">Environments</div>
          <h3>3</h3>
          <p className="muted">Development, staging, production</p>
        </article>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h3>Deployment environments</h3>
          <span className="activity-label">PLANNED SETUP</span>
        </div>
        {[
          ['Development', 'Local Spring Boot + React', 'Available'],
          ['Staging', 'Kubernetes staging environment', 'Not configured'],
          ['Production', 'AWS EKS environment', 'Not configured'],
        ].map(([name, detail, status]) => (
          <div className="activity-row" key={name}>
            <span className="activity-symbol blue">⇧</span>
            <div>
              <strong>{name}</strong>
              <small>{detail}</small>
            </div>
            <time>{status}</time>
          </div>
        ))}
      </section>
    </>
  )

  const securityPage = (
    <>
      {pageHeading(
        'APPLICATION SECURITY',
        'Security Center',
        'Review the security tools planned for your DevSecOps workflow.'
      )}

      <section className="metrics-grid">
        <article className="metric-card">
          <div className="metric-top">Security scanner</div>
          <h3>Trivy</h3>
          <p className="muted">Planned integration</p>
        </article>
        <article className="metric-card">
          <div className="metric-top">Code analysis</div>
          <h3>SonarQube</h3>
          <p className="muted">Planned integration</p>
        </article>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h3>Security workflow</h3>
          <span className="activity-label">NOT YET SCANNED</span>
        </div>
        {[
          ['Source code analysis', 'SonarQube'],
          ['Container vulnerability scan', 'Trivy'],
          ['Dependency security check', 'Maven'],
          ['Image security verification', 'Trivy'],
        ].map(([name, tool]) => (
          <div className="activity-row" key={name}>
            <span className="activity-symbol purple">⬡</span>
            <div>
              <strong>{name}</strong>
              <small>Tool: {tool}</small>
            </div>
            <time>Pending</time>
          </div>
        ))}
      </section>
    </>
  )

  const monitoringPage = (
    <>
      {pageHeading(
        'INFRASTRUCTURE OBSERVABILITY',
        'Monitoring',
        'A view of the monitoring tools planned for your application.'
      )}

      <section className="metrics-grid">
        <article className="metric-card">
          <div className="metric-top">Backend</div>
          <h3>8080</h3>
          <p className="muted">Spring Boot port</p>
        </article>
        <article className="metric-card">
          <div className="metric-top">Frontend</div>
          <h3>5173</h3>
          <p className="muted">Vite development port</p>
        </article>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h3>Monitoring stack</h3>
          <span className="activity-label">PLANNED SETUP</span>
        </div>
        {[
          ['Prometheus', 'Metrics collection'],
          ['Grafana', 'Monitoring dashboards'],
          ['Node Exporter', 'Infrastructure metrics'],
          ['Spring Boot Actuator', 'Application health endpoints'],
        ].map(([name, detail]) => (
          <div className="activity-row" key={name}>
            <span className="activity-symbol green">◉</span>
            <div>
              <strong>{name}</strong>
              <small>{detail}</small>
            </div>
            <time>Not configured</time>
          </div>
        ))}
      </section>
    </>
  )

  const pages = {
    'Overview': overviewPage,
    'CI/CD Pipeline': pipelinePage,
    'Deployments': deploymentsPage,
    'Security': securityPage,
    'Monitoring': monitoringPage,
  }

  const menuItems = [
    'Overview',
    'CI/CD Pipeline',
    'Deployments',
    'Security',
    'Monitoring',
  ]

  const menuIcons = ['◫', '⌘', '⇧', '⬡', '◉']

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <span>Dev<span className="brand-highlight">Sphere</span></span>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="navigation">
          {menuItems.map((item, index) => (
            <button
              key={item}
              className={`nav-item ${activePage === item ? 'active' : ''}`}
              onClick={() => setActivePage(item)}
            >
              <span className="nav-icon">{menuIcons[index]}</span>
              {item}
              {item === 'CI/CD Pipeline' && (
                <span className="nav-count">5</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">KG</div>
          <div>
            <strong>Project Admin</strong>
            <small>DevSecOps Engineer</small>
          </div>
          <span className="profile-menu">•••</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">WORKSPACE / DASHBOARD</p>
            <h1>{activePage}</h1>
          </div>
          <div className="topbar-right">
            <span className="live-status">
              <span className="live-dot"></span>
              Development dashboard
            </span>
            <div className="top-avatar">KG</div>
          </div>
        </header>

        {pages[activePage]}

        <footer className="footer">
          <span>DevSphere · DevSecOps Platform</span>
          <span>Designed for secure delivery ✦</span>
        </footer>
      </main>
    </div>
  )
}

export default App
