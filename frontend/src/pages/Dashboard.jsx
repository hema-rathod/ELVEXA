import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import '../components/Dashboard.css'

const modules = [
  {
    number: '01',
    icon: '✉',
    title: 'Phishing Awareness',
    description: 'Recognize deceptive emails, messages and suspicious links.',
    path: '/phishing',
    color: 'dash-teal',
    status: 'Available',
  },
  {
    number: '02',
    icon: '☎',
    title: 'Digital Arrest Awareness',
    description: 'Identify fake authority calls and intimidation tactics.',
    path: '/digital-arrest',
    color: 'dash-coral',
    status: 'Available',
  },
  {
    number: '03',
    icon: '▣',
    title: 'Malicious Applications',
    description: 'Understand malware, app permissions and suspicious APKs.',
    path: '/malicious-apps',
    color: 'dash-blue',
    status: 'Available',
  },
]

function Dashboard() {
  const navigate = useNavigate()

  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const loadDashboard = async () => {
      const token =
        localStorage.getItem('elvexa_token') ||
        sessionStorage.getItem('elvexa_token')

      if (!token) {
        navigate('/login', { replace: true })
        return
      }

      try {
        const response = await api.get('/users/dashboard')

        if (isMounted) {
          setDashboard(response)
        }
      } catch (err) {
        if (!isMounted) return

        if (
          err.message.toLowerCase().includes('authentication') ||
          err.message.toLowerCase().includes('token')
        ) {
          localStorage.removeItem('elvexa_token')
          sessionStorage.removeItem('elvexa_token')
          navigate('/login', { replace: true })
          return
        }

        setError(err.message || 'Unable to load dashboard data.')
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadDashboard()

    return () => {
      isMounted = false
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('elvexa_token')
    sessionStorage.removeItem('elvexa_token')
    navigate('/login', { replace: true })
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Recently'

    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  const user = dashboard?.user

  return (
    <main className="dashboard-page">

      {/* SIDEBAR */}

      <aside className="dashboard-sidebar">

        <Link to="/" className="dashboard-brand">
          <span className="dashboard-logo">E</span>
          ELVEXA<span>.</span>
        </Link>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="dashboard-nav">

          <a href="#overview" className="dashboard-nav-link active">
            <span>⌂</span> Overview
          </a>

          <a href="#learning" className="dashboard-nav-link">
            <span>▤</span> My Learning
          </a>

          <Link to="/url-checker" className="dashboard-nav-link">
            <span>⌕</span> URL Checker
          </Link>

          <a href="#activity" className="dashboard-nav-link">
            <span>◷</span> Activity
          </a>

        </nav>

        <div className="sidebar-label sidebar-tools-label">
          ACCOUNT
        </div>

        <nav className="dashboard-nav">

          <button
            type="button"
            className="dashboard-nav-link"
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              width: '100%',
              textAlign: 'left',
              cursor: 'pointer',
              font: 'inherit',
            }}
          >
            <span>⇥</span> Sign Out
          </button>

          <Link to="/" className="dashboard-nav-link">
            <span>⌂</span> Back to Home
          </Link>

        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-shield">🛡️</div>
          <strong>Stay Cyber Smart</strong>
          <p>Awareness is your strongest defence.</p>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <section className="dashboard-main" id="overview">

        <header className="dashboard-topbar">

          <div>
            <span className="dashboard-date-label">
              ELVEXA LEARNING SPACE
            </span>

            <h2>My Dashboard</h2>
          </div>

          <div className="dashboard-profile">
            <span className="profile-avatar">
              {user?.full_name?.charAt(0).toUpperCase() || 'U'}
            </span>

            <div>
              <strong>
                {loading ? 'Loading...' : user?.full_name || 'User'}
              </strong>

              <small>
                {user?.email || 'Learning Account'}
              </small>
            </div>

          </div>

        </header>

        {/* LOADING / ERROR */}

        {loading && (
          <div className="activity-empty-state">
            <div className="activity-empty-icon">✧</div>
            <h3>Preparing your dashboard...</h3>
            <p>Fetching your personal learning information.</p>
          </div>
        )}

        {!loading && error && (
          <div className="auth-error">
            {error}
            <br />
            <button
              type="button"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && dashboard && (
          <>

            {/* WELCOME BANNER */}

            <section className="dashboard-welcome">

              <div className="welcome-content">

                <span className="welcome-badge">
                  ✦ YOUR DIGITAL SAFETY JOURNEY
                </span>

                <h1>
                  Welcome back,<br />
                  <span>{user?.full_name?.split(' ')[0]}.</span>
                </h1>

                <p>
                  Knowledge is protection. Explore your learning modules,
                  understand cyber threats and build safer online habits.
                </p>

                <Link to="/phishing" className="welcome-button">
                  Continue Learning →
                </Link>

              </div>

              <div className="welcome-illustration">

                <div className="welcome-circle circle-one"></div>
                <div className="welcome-circle circle-two"></div>

                <div className="welcome-shield">

                  <svg viewBox="0 0 120 130" fill="none">

                    <path
                      d="M60 8L105 25V59C105 88 86 109 60 122C34 109 15 88 15 59V25Z"
                      fill="url(#dashboardShield)"
                      stroke="white"
                      strokeWidth="3"
                    />

                    <path
                      d="M40 63L54 77L83 46"
                      stroke="white"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <defs>
                      <linearGradient
                        id="dashboardShield"
                        x1="15"
                        y1="8"
                        x2="105"
                        y2="122"
                      >
                        <stop stopColor="#00B8B0" />
                        <stop offset="1" stopColor="#4169E1" />
                      </linearGradient>
                    </defs>

                  </svg>

                </div>

                <div className="welcome-floating floating-left">
                  ✓ Stay Aware
                </div>

                <div className="welcome-floating floating-right">
                  ✦ Stay Protected
                </div>

              </div>

            </section>

            {/* REAL STATISTICS */}

            <section className="dashboard-stats">

              <div className="dashboard-stat stat-teal">
                <div className="stat-icon">▤</div>

                <div>
                  <span>QUIZ ATTEMPTS</span>
                  <h3>{dashboard.total_attempts}</h3>
                  <p>Total completed attempts</p>
                </div>
              </div>

              <div className="dashboard-stat stat-blue">
                <div className="stat-icon">◎</div>

                <div>
                  <span>AVERAGE SCORE</span>
                  <h3>
                    {dashboard.average_score_percentage}%
                  </h3>
                  <p>Overall quiz performance</p>
                </div>
              </div>

              <div className="dashboard-stat stat-coral">
                <div className="stat-icon">✓</div>

                <div>
                  <span>CORRECT ANSWERS</span>
                  <h3>{dashboard.total_correct_answers}</h3>
                  <p>
                    Out of {dashboard.total_questions_answered} questions
                  </p>
                </div>
              </div>

            </section>

            {/* LEARNING MODULES */}

            <section className="dashboard-learning" id="learning">

              <div className="dashboard-section-heading">

                <div>
                  <span className="dashboard-section-label">
                    YOUR LEARNING PATH
                  </span>

                  <h2>Explore your modules.</h2>

                  <p>
                    Build your cybersecurity knowledge one step at a time.
                  </p>
                </div>

                <Link to="/" className="dashboard-view-link">
                  Explore ELVEXA ↗
                </Link>

              </div>

              <div className="dashboard-module-grid">

                {modules.map((module) => (

                  <article
                    className={`dashboard-module-card ${module.color}`}
                    key={module.number}
                  >

                    <div className="module-card-top">

                      <span className="module-card-icon">
                        {module.icon}
                      </span>

                      <span className="module-card-number">
                        {module.number}
                      </span>

                    </div>

                    <span className="module-available">
                      ● {module.status}
                    </span>

                    <h3>{module.title}</h3>

                    <p>{module.description}</p>

                    <Link
                      to={module.path}
                      className="module-open-link"
                    >
                      Open Module <span>→</span>
                    </Link>

                  </article>

                ))}

              </div>

            </section>

            {/* SECURITY TOOLKIT */}

            <section className="dashboard-toolkit">

              <div className="toolkit-content">

                <span className="dashboard-section-label">
                  SECURITY TOOLKIT
                </span>

                <h2>Think before you click.</h2>

                <p>
                  Have you received a suspicious link? Inspect its URL
                  structure for common warning signs using the ELVEXA
                  URL Checker.
                </p>

                <Link to="/url-checker" className="toolkit-button">
                  Open URL Checker ↗
                </Link>

              </div>

              <div className="toolkit-icon">🔍</div>

            </section>

            {/* RECENT ACTIVITY */}

            <section className="dashboard-activity" id="activity">

              <div className="dashboard-section-heading">

                <div>
                  <span className="dashboard-section-label">
                    YOUR ACTIVITY
                  </span>

                  <h2>Your learning journey.</h2>

                  <p>
                    Track your recent quiz attempts and performance.
                  </p>
                </div>

              </div>

              {dashboard.recent_attempts.length > 0 ? (

                <div className="activity-empty-state">

                  {dashboard.recent_attempts.map((attempt) => (

                    <div
                      key={attempt.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '16px',
                        flexWrap: 'wrap',
                        padding: '16px',
                        borderBottom: '1px solid #e8eeee',
                        textAlign: 'left',
                      }}
                    >

                      <div>
                        <h3>{attempt.category}</h3>

                        <p>
                          {attempt.difficulty} ·{' '}
                          {formatDate(attempt.created_at)}
                        </p>
                      </div>

                      <div>
                        <strong>
                          {attempt.score}/{attempt.total_questions}
                        </strong>

                        <p>{attempt.percentage}%</p>
                      </div>

                    </div>

                  ))}

                </div>

              ) : (

                <div className="activity-empty-state">

                  <div className="activity-empty-icon">✧</div>

                  <h3>Your learning journey starts here!</h3>

                  <p>
                    Complete a quiz to see your attempts, scores and
                    learning progress displayed here.
                  </p>

                  <Link to="/quiz-hub" className="toolkit-button">
                    Explore Quiz Hub →
                  </Link>

                </div>

              )}

            </section>

            {/* CATEGORY PERFORMANCE */}

            <section className="dashboard-activity">

              <div className="dashboard-section-heading">

                <div>
                  <span className="dashboard-section-label">
                    PERFORMANCE INSIGHTS
                  </span>

                  <h2>Category-wise performance.</h2>

                  <p>
                    Understand how you're performing across different
                    cybersecurity topics.
                  </p>
                </div>

              </div>

              {dashboard.category_performance.length > 0 ? (

                <div className="activity-empty-state">

                  {dashboard.category_performance.map((category) => (

                    <div
                      key={category.category}
                      style={{
                        padding: '16px',
                        borderBottom: '1px solid #e8eeee',
                        textAlign: 'left',
                      }}
                    >

                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '12px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <strong>{category.category}</strong>

                        <strong>
                          {category.average_score_percentage}%
                        </strong>
                      </div>

                      <p>
                        {category.attempts} attempts ·{' '}
                        {category.total_correct}/{category.total_questions}{' '}
                        correct answers
                      </p>

                    </div>

                  ))}

                </div>

              ) : (

                <div className="activity-empty-state">
                  <p>
                    Category performance will appear after you complete
                    your first quiz.
                  </p>
                </div>

              )}

            </section>

          </>
        )}

        {/* FOOTER */}

        <footer className="dashboard-footer">

          <span>
            ELVEXA. Exposing what hides behind the screen.
          </span>

          <span>
            Think Smart. Browse Safe. Stay Protected.
          </span>

        </footer>

      </section>

    </main>
  )
}

export default Dashboard
