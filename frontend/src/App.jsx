import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

import Phishing from './pages/Phishing'
import DigitalArrest from './pages/DigitalArrest'
import MaliciousApps from './pages/MaliciousApps'
import URLChecker from './pages/URLChecker'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import QuizHub from './pages/QuizHub'

const threats = [
  {
    number: '01',
    icon: '✉',
    title: 'Phishing Scams',
    description: 'Learn to identify fraudulent emails, suspicious links and messages designed to steal your personal information.',
    path: '/phishing',
    color: 'phishing',
  },
  {
    number: '02',
    icon: '☎',
    title: 'Digital Arrest',
    description: 'Recognize fake authority calls, intimidation tactics and digital arrest scams.',
    path: '/digital-arrest',
    color: 'arrest',
  },
  {
    number: '03',
    icon: '▣',
    title: 'Malicious Applications',
    description: 'Understand dangerous application permissions and suspicious APK files.',
    path: '/malicious-apps',
    color: 'malware',
  },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="/" className="brand">
          <span className="brand-symbol">E</span>
          <span>ELVEXA<span className="brand-dot">.</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="/#threats" onClick={() => setMenuOpen(false)}>Explore Threats</a>
          <a href="/url-checker" onClick={() => setMenuOpen(false)}>URL Checker</a>
          <a href="/quiz-hub" onClick={() => setMenuOpen(false)}>Quiz Hub</a>
          <a href="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</a>
          <a href="/#protection" onClick={() => setMenuOpen(false)}>Stay Protected</a>
          <a href="/#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="/login" onClick={() => setMenuOpen(false)}>Sign In</a>

          <a
            href="/register"
            className="nav-button"
            onClick={() => setMenuOpen(false)}
          >
            Get Started ↗
          </a>
        </nav>
      </div>
    </header>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-decoration hero-decoration-one" />
        <div className="hero-decoration hero-decoration-two" />

        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="live-dot" />
              YOUR DIGITAL SAFETY COMPANION
            </div>

            <h1>
              Outsmart the Scam.
              <br />
              <span className="hero-gradient">Own Your Digital World.</span>
            </h1>

            <p className="hero-description">
              The digital world should empower you, not put you at risk.
              Learn to recognize cyber threats, understand online scams
              and protect what matters most.
            </p>

            <div className="hero-actions">
              <a href="#threats" className="primary-button">
                Explore Cyber Threats →
              </a>

              <a href="#protection" className="secondary-button">
                Learn to Stay Safe
              </a>
            </div>

            <div className="hero-note">
              ✦ Awareness is your first line of defence.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="shield-card">
              <div className="shield-top">
                <span>✦</span>
                <span className="shield-status">PROTECTION AWARENESS</span>
              </div>

              <div className="shield-icon">
                <svg viewBox="0 0 120 130" fill="none">
                  <path
                    d="M60 8 L105 25 V59 C105 88 86 109 60 122 C34 109 15 88 15 59 V25 Z"
                    fill="url(#shieldGradient)"
                    stroke="white"
                    strokeWidth="3"
                  />
                  <path
                    d="M40 63 L54 77 L83 46"
                    stroke="white"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient id="shieldGradient" x1="15" y1="8" x2="105" y2="122">
                      <stop stopColor="#00B8B0" />
                      <stop offset="1" stopColor="#087F68" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <h3>Your Safety Matters.</h3>
              <p>Stay informed. Stay alert. Stay protected.</p>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon turquoise-icon">✓</span>
              <div>
                <strong>Stay Aware</strong>
                <small>Recognize the signs</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="floating-icon coral-icon">!</span>
              <div>
                <strong>Think Before You Click</strong>
                <small>Your safety comes first</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="trust-item">◎ Learn about cyber threats</div>
        <div className="trust-item">◇ Recognize suspicious activity</div>
        <div className="trust-item">✧ Build safer digital habits</div>
      </section>

      <section className="threat-section section" id="threats">
        <div className="container">
          <div className="section-top">
            <div>
              <span className="eyebrow">KNOW THE THREATS</span>
              <h2 className="section-heading">
                Awareness is your <span className="gradient-text">superpower.</span>
              </h2>
            </div>

            <p className="section-description">
              Understanding cybercriminals' methods is the first step
              towards protecting yourself.
            </p>
          </div>

          <div className="threat-grid">
            {threats.map((threat) => (
              <article
                className={`threat-card ${threat.color}`}
                key={threat.number}
              >
                <div className="threat-card-top">
                  <span className="threat-icon">{threat.icon}</span>
                  <span className="threat-number">{threat.number}</span>
                </div>

                <span className="threat-label">CYBER AWARENESS</span>
                <h3>{threat.title}</h3>
                <p>{threat.description}</p>

                <a href={threat.path} className="learn-link">
                  Explore module ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="protection-section section" id="protection">
        <div className="container protection-container">
          <div className="protection-heading">
            <span className="eyebrow">YOUR DIGITAL DEFENCE</span>
            <h2 className="section-heading">
              Three steps.<br />
              <span className="gradient-text">One safer you.</span>
            </h2>
            <p>
              You don't need to be a cybersecurity expert to protect
              yourself. You need the right knowledge.
            </p>
          </div>

          <div className="steps-list">
            {[
              ['01', 'Learn', 'Understand how online scams operate.'],
              ['02', 'Recognize', 'Identify suspicious links, calls and applications.'],
              ['03', 'Protect', 'Make informed decisions and practise safer habits.'],
            ].map(([number, title, description]) => (
              <div className="step-item" key={number}>
                <span className="step-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <span className="step-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" id="about">
        <div className="cta-content">
          <span className="cta-eyebrow">
            YOUR DIGITAL WORLD. YOUR RESPONSIBILITY.
          </span>

          <h2>
            Don't let a scam<br />
            <span>catch you unaware.</span>
          </h2>

          <p>
            Start learning today. A little awareness can make a big difference.
          </p>

          <a href="#threats" className="cta-button">
            Begin Your Journey →
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <a href="/" className="brand">
              <span className="brand-symbol">E</span>
              <span>ELVEXA<span className="brand-dot">.</span></span>
            </a>

            <p>
              Exposing what hides behind the screen.<br />
              Empowering people through cyber awareness.
            </p>
          </div>

          <div className="footer-message">
            <span>Think Smart. Browse Safe. Stay Protected.</span>
            <small>
              © {new Date().getFullYear()} ELVEXA. All rights reserved.
            </small>
          </div>
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/phishing" element={<Phishing />} />
        <Route path="/digital-arrest" element={<DigitalArrest />} />
        <Route path="/malicious-apps" element={<MaliciousApps />} />
        <Route path="/url-checker" element={<URLChecker />} />
        <Route path="/quiz-hub" element={<QuizHub />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App