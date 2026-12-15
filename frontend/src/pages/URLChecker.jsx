import { useState } from 'react'
import { api } from '../services/api'
import './URLChecker.css'

const samples = [
  {
    label: 'Example 1',
    description: 'A normal-looking example',
    url: 'https://example.test/account',
  },
  {
    label: 'Example 2',
    description: 'An insecure connection',
    url: 'http://example.test/login',
  },
  {
    label: 'Example 3',
    description: 'An unusually long URL',
    url: 'https://example.test/verify/account/security/update/confirmation',
  },
]

function getRiskClass(level) {
  const normalized = String(level || '').toLowerCase()

  if (normalized === 'high') return 'high'
  if (normalized === 'moderate' || normalized === 'medium') return 'moderate'

  return 'low'
}

function getHostname(input) {
  try {
    const normalized = /^https?:\/\//i.test(input)
      ? input
      : `https://${input}`

    return new URL(normalized).hostname
  } catch {
    return input
  }
}

function URLChecker() {
  const [url, setUrl] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError('Please enter a URL before starting the analysis.')
      setResult(null)
      return
    }

    setError('')
    setResult(null)
    setLoading(true)

    try {
      const response = await api.post('/url-checker/analyze', {
        url: url.trim(),
      })

      const riskClass = getRiskClass(response.risk_level)

      const findings = (response.detected_issues || []).map(
        (issue, index) => ({
          type: 'warning',
          title: issue,
          detail: issue,
          id: index,
        })
      )

      if (findings.length === 0) {
        findings.push({
          type: 'good',
          title: 'No obvious structural warning signs',
          detail:
            'The checker did not identify the warning patterns covered by this basic analysis. This does not establish that the website is safe.',
          id: 'safe',
        })
      }

      setResult({
        originalURL: response.url,
        hostname: getHostname(response.url),
        score: response.risk_score,
        risk: response.risk_level,
        riskClass,
        findings,
        recommendations: response.recommendations || [],
        analysisType: response.analysis_type,
        isSuspicious: response.is_suspicious,
      })
    } catch (err) {
      setError(
        err.message ||
        'Unable to analyse this URL. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setUrl('')
    setResult(null)
    setError('')
  }

  const handleSample = (sampleURL) => {
    setUrl(sampleURL)
    setResult(null)
    setError('')
  }

  return (
    <main className="url-checker-page">

      {/* HERO SECTION */}

      <section className="url-hero">

        <div className="url-hero-content">

          <span className="url-eyebrow">
            ELVEXA SECURITY TOOLKIT · 04
          </span>

          <h1>
            Before you click,
            <span> check the link.</span>
          </h1>

          <p>
            One suspicious link can expose your digital world.
            Understand the warning signs before trusting a URL.
          </p>

          <div className="url-hero-badges">
            <span>✦ Instant analysis</span>
            <span>✦ No website visits</span>
            <span>✦ Privacy-friendly</span>
          </div>

        </div>

        <div className="url-hero-visual">

          <div className="url-orbit orbit-one"></div>
          <div className="url-orbit orbit-two"></div>

          <div className="url-shield">

            <svg viewBox="0 0 120 120" fill="none">

              <path
                d="M60 9L101 25V55C101 82 84 101 60 111C36 101 19 82 19 55V25L60 9Z"
                fill="url(#shieldGradient)"
              />

              <path
                d="M60 9L101 25V55C101 82 84 101 60 111C36 101 19 82 19 55V25L60 9Z"
                stroke="white"
                strokeWidth="3"
              />

              <path
                d="M43 60L54 71L78 46"
                stroke="white"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <defs>
                <linearGradient
                  id="shieldGradient"
                  x1="20"
                  y1="10"
                  x2="100"
                  y2="110"
                >
                  <stop stopColor="#00B8B0" />
                  <stop offset="1" stopColor="#4169E1" />
                </linearGradient>
              </defs>

            </svg>

          </div>

          <div className="url-floating-tag tag-top">
            <span>✦</span> Smart inspection
          </div>

          <div className="url-floating-tag tag-bottom">
            <span>✓</span> Stay protected
          </div>

        </div>

      </section>

      {/* URL INSPECTOR */}

      <section className="url-tool-section">

        <div className="url-section-heading">
          <span className="url-section-label">
            THE URL INSPECTOR
          </span>

          <h2>Is this link worth trusting?</h2>

          <p>
            Paste the URL below to inspect its structure for common
            warning signs.
          </p>
        </div>

        <div className="url-input-card">

          <label htmlFor="url-input">
            Paste a website address
          </label>

          <div className="url-input-wrapper">

            <span className="url-input-icon">↗</span>

            <input
              id="url-input"
              type="text"
              placeholder="https://example.com"
              value={url}
              disabled={loading}
              onChange={(event) => {
                setUrl(event.target.value)
                setError('')
                setResult(null)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !loading) {
                  handleAnalyze()
                }
              }}
            />

            {url && (
              <button
                className="url-clear-button"
                onClick={handleClear}
                disabled={loading}
              >
                Clear
              </button>
            )}

          </div>

          {error && (
            <p className="url-error-message">
              {error}
            </p>
          )}

          <button
            className="url-analyze-button"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? 'Analysing...' : 'Analyze URL'}
            {!loading && <span>→</span>}
          </button>

          <p className="url-privacy-note">
            🔒 Your URL is analysed by the ELVEXA backend.
            The checker examines URL structure and does not open
            or visit the website.
          </p>

        </div>

        {/* SAMPLE URLS */}

        <div className="url-samples">

          <h3>Try an example</h3>

          <div className="url-sample-list">

            {samples.map((sample) => (
              <button
                key={sample.label}
                className="url-sample-button"
                onClick={() => handleSample(sample.url)}
                disabled={loading}
              >

                <span className="sample-icon">↗</span>

                <span>
                  <strong>{sample.label}</strong>
                  <small>{sample.description}</small>
                </span>

              </button>
            ))}

          </div>

        </div>

      </section>

      {/* ANALYSIS RESULTS */}

      {result && (

        <section className="url-results-section">

          <div className="url-results-heading">

            <span className="url-section-label">
              ANALYSIS COMPLETE
            </span>

            <h2>Your URL inspection report</h2>

          </div>

          {/* RISK SCORE */}

          <div className={`url-result-card ${result.riskClass}`}>

            <div className="url-result-top">

              <div>

                <span className="result-small-label">
                  RISK INDICATOR
                </span>

                <h3>{result.risk} Risk Indicators</h3>

                <p>{result.hostname}</p>

              </div>

              <div className={`url-score ${result.riskClass}`}>
                <strong>{result.score}</strong>
                <span>/100</span>
              </div>

            </div>

            <div className="url-score-track">

              <div
                className={`url-score-fill ${result.riskClass}`}
                style={{
                  width: `${result.score}%`,
                }}
              ></div>

            </div>

            <p className="url-score-disclaimer">
              This is a heuristic warning score, not a malware
              detection result or a guarantee of website safety.
            </p>

          </div>

          {/* DETECTED FINDINGS */}

          <div className="url-findings-heading">

            <h3>What did we discover?</h3>

            <span>{result.findings.length} findings</span>

          </div>

          <div className="url-findings-list">

            {result.findings.map((finding, index) => (

              <div
                className={`url-finding ${finding.type}`}
                key={finding.id ?? index}
              >

                <div className="finding-symbol">
                  {finding.type === 'good'
                    ? '✓'
                    : finding.type === 'danger'
                      ? '!'
                      : finding.type === 'warning'
                        ? '⚠'
                        : 'i'}
                </div>

                <div>
                  <h4>{finding.title}</h4>
                  <p>{finding.detail}</p>
                </div>

              </div>

            ))}

          </div>

          {/* BACKEND RECOMMENDATIONS */}

          <div className="url-advice-card">

            <span className="advice-icon">🛡️</span>

            <div>

              <h3>ELVEXA recommends</h3>

              {result.recommendations.length > 0 ? (

                <ul>
                  {result.recommendations.map((recommendation, index) => (
                    <li key={index}>{recommendation}</li>
                  ))}
                </ul>

              ) : (

                <p>
                  Never enter passwords, OTPs, banking information
                  or personal details through an unexpected link.
                  Verify the website independently using its
                  official address.
                </p>

              )}

            </div>

          </div>

          <button
            className="url-check-again"
            onClick={handleClear}
          >
            Check another URL ↗
          </button>

        </section>

      )}

      {/* AWARENESS STRIP */}

      <section className="url-awareness-strip">

        <div className="url-awareness-icon">💡</div>

        <div>

          <h3>
            Remember: HTTPS doesn't mean trustworthy.
          </h3>

          <p>
            Even fraudulent websites can use HTTPS. Always inspect
            the domain name and verify unexpected links independently.
          </p>

        </div>

      </section>

    </main>
  )
}

export default URLChecker
