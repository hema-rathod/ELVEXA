import { useState } from 'react'
import './DigitalArrest.css'

const questions = [
  {
    question: 'You receive a video call from someone claiming to be a police officer. They accuse you of being involved in a crime and order you not to disconnect. What should you do?',
    options: [
      'Follow their instructions because they sound official.',
      'Stay calm, end the call and independently verify the claim.',
      'Share your identity documents to prove your innocence.',
    ],
    answer: 1,
    explanation: 'Scammers impersonate law enforcement to create fear. End the call and verify any claim through independently obtained official contact details.'
  },
  {
    question: 'A caller says your bank account is under investigation and asks you to transfer money to a special account for verification. What is the warning sign?',
    options: [
      'They are asking you to transfer money under pressure.',
      'They know your name.',
      'They are speaking formally.',
    ],
    answer: 0,
    explanation: 'No legitimate investigation requires you to transfer money to a so-called safe account. Never send money because of threats made over a call.'
  },
  {
    question: 'A person claiming to be from the CBI tells you that you must remain on a video call and cannot contact your family. What should you recognize?',
    options: [
      'A normal investigation procedure.',
      'A mandatory online verification process.',
      'An intimidation tactic designed to isolate you.',
    ],
    answer: 2,
    explanation: 'Scammers may isolate victims to prevent them from seeking help. You are allowed to end suspicious calls and contact trusted people.'
  },
  {
    question: 'What should you do if you have already transferred money to a suspected digital arrest scammer?',
    options: [
      'Wait for the investigation to finish.',
      'Immediately contact 1930 and report it on cybercrime.gov.in.',
      'Pay another amount to recover the money.',
    ],
    answer: 1,
    explanation: 'Report financial cyber fraud immediately through helpline 1930 and the National Cyber Crime Reporting Portal. Contact your bank as well.'
  }
]

function DigitalArrest() {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 1 : 0),
    0
  )

  const handleAnswer = (questionIndex, optionIndex) => {
    if (submitted) return

    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: optionIndex
    }))
  }

  const restartQuiz = () => {
    setAnswers({})
    setSubmitted(false)
  }

  return (
    <main className="arrest-page">

      <section className="arrest-hero">
        <div className="arrest-hero-decoration arrest-decoration-one" />
        <div className="arrest-hero-decoration arrest-decoration-two" />

        <div className="arrest-container arrest-hero-grid">
          <div className="arrest-hero-content">
            <span className="arrest-badge">
              <span /> CYBER AWARENESS MODULE 02
            </span>

            <h1>
              A call cannot
              <br />
              <span>put you under arrest.</span>
            </h1>

            <p>
              Learn how criminals impersonate police officers and
              government authorities to frighten people into handing
              over their money and personal information.
            </p>

            <a href="#arrest-learn" className="arrest-primary-button">
              Understand the Scam ↓
            </a>

            <div className="arrest-hero-note">
              ✦ Stay calm. Verify independently. Never pay out of fear.
            </div>
          </div>

          <div className="arrest-visual">
            <div className="arrest-visual-glow" />

            <div className="arrest-call-card">
              <div className="arrest-call-top">
                <span className="call-indicator" />
                <span>ILLUSTRATIVE SCAM CALL</span>
                <span className="call-warning">!</span>
              </div>

              <div className="caller-icon">☎</div>

              <h3>Unknown Caller</h3>
              <p>Claiming to be a government official</p>

              <div className="fake-call-message">
                <span>⚠</span>
                <div>
                  <strong>THREAT DETECTED</strong>
                  <small>Urgent demands and intimidation</small>
                </div>
              </div>

              <div className="call-action-row">
                <span>✕ End suspicious call</span>
                <span>✓ Verify independently</span>
              </div>
            </div>

            <div className="arrest-floating-tag">
              <span>🛡</span>
              <div>
                <strong>Know Your Rights</strong>
                <small>Don't fall for fear.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="arrest-fact-strip">
        <div>
          <strong>NO</strong>
          <span>Legitimate digital arrest</span>
        </div>
        <div>
          <strong>1930</strong>
          <span>Cyber financial fraud helpline (India)</span>
        </div>
        <div>
          <strong>VERIFY</strong>
          <span>Before trusting any caller</span>
        </div>
      </section>

      <section className="arrest-section" id="arrest-learn">
        <div className="arrest-container">
          <div className="arrest-section-heading">
            <span className="arrest-eyebrow">UNDERSTAND THE THREAT</span>
            <h2>
              What is a <span>Digital Arrest Scam?</span>
            </h2>
            <p>
              A digital arrest scam is a form of cyber fraud in which
              criminals pretend to be law enforcement or government
              officials to frighten victims into obeying their demands.
            </p>
          </div>

          <div className="arrest-explanation-card">
            <div className="explanation-icon">⚖</div>
            <div>
              <h3>Remember this important fact</h3>
              <p>
                There is no legal process called a digital arrest in
                India. A video call, phone call or online message cannot
                place you under arrest.
              </p>
            </div>
          </div>

          <div className="arrest-section-heading arrest-tactics-heading">
            <span className="arrest-eyebrow">HOW THE SCAM WORKS</span>
            <h2>
              Four stages of <span>manipulation.</span>
            </h2>
            <p>
              Scammers use psychological pressure to make victims
              panic and act without thinking.
            </p>
          </div>

          <div className="arrest-stages">
            {[
              ['01', 'Fake Identity', 'The scammer impersonates a police officer, CBI official or another authority.'],
              ['02', 'Fear & Intimidation', 'They invent allegations involving parcels, identity documents, bank accounts or criminal cases.'],
              ['03', 'Isolation & Pressure', 'They may demand secrecy, keep victims on video calls and discourage them from contacting others.'],
              ['04', 'Financial Exploitation', 'They demand money through threats, fake verification procedures or so-called safe accounts.'],
            ].map(([number, title, description]) => (
              <article className="arrest-stage-card" key={number}>
                <span className="arrest-stage-number">{number}</span>
                <div className="arrest-stage-line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="arrest-warning-section">
        <div className="arrest-container">
          <div className="arrest-section-heading">
            <span className="arrest-eyebrow">RECOGNIZE THE RED FLAGS</span>
            <h2>
              Don't ignore these <span>warning signs.</span>
            </h2>
          </div>

          <div className="arrest-warning-grid">
            {[
              ['☎', 'Unexpected authority calls', 'Someone suddenly claims to be a police or government official investigating you.'],
              ['⚠', 'Threats of immediate arrest', 'They threaten serious consequences unless you follow their instructions immediately.'],
              ['◉', 'Forced video monitoring', 'They insist you remain on camera or prevent you from contacting your family.'],
              ['₹', 'Demands for money', 'They ask you to transfer money for verification, clearance or protection.'],
              ['▣', 'Requests for confidential details', 'They demand OTPs, passwords, banking information or identity documents.'],
              ['⌛', 'Extreme urgency', 'They pressure you to act immediately and refuse to let you verify their claims.'],
            ].map(([icon, title, description]) => (
              <article className="arrest-warning-card" key={title}>
                <span className="warning-icon">{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="arrest-scenario-section">
        <div className="arrest-container arrest-scenario-grid">
          <div className="scenario-content">
            <span className="arrest-eyebrow">REAL-LIFE AWARENESS SCENARIO</span>
            <h2>
              Imagine receiving <span>this call.</span>
            </h2>
            <p>
              The following is an illustrative fictional scenario
              showing how a digital arrest scam may unfold.
            </p>

            <div className="scenario-dialogue">
              <div className="scenario-message scammer-message">
                <span>UNKNOWN CALLER</span>
                Your identity documents are connected to a criminal
                investigation. You must cooperate immediately.
              </div>

              <div className="scenario-message victim-message">
                <span>YOU</span>
                Can I contact the police station directly to verify this?
              </div>

              <div className="scenario-message scammer-message">
                <span>UNKNOWN CALLER</span>
                Do not disconnect or tell anyone. Transfer money for
                verification to avoid arrest.
              </div>
            </div>
          </div>

          <div className="scenario-reveal">
            <span className="scenario-shield">🛡</span>
            <span className="arrest-eyebrow">THE RIGHT RESPONSE</span>
            <h3>Stop. Disconnect. Verify.</h3>
            <p>
              Do not transfer money or share confidential information.
              End the suspicious call and independently contact the
              relevant authority using an official number.
            </p>
            <div className="scenario-reminder">
              <span>✓</span>
              You have the right to seek help and verify a claim.
            </div>
          </div>
        </div>
      </section>

      <section className="arrest-quiz-section" id="arrest-quiz">
        <div className="arrest-container">
          <div className="arrest-section-heading">
            <span className="arrest-eyebrow">TEST YOUR AWARENESS</span>
            <h2>
              Would you spot <span>the scam?</span>
            </h2>
            <p>
              Answer these four questions and see how prepared you are.
            </p>
          </div>

          <div className="arrest-quiz-card">
            <div className="arrest-quiz-header">
              <div>
                <span className="quiz-label">DIGITAL ARREST CHALLENGE</span>
                <h3>Think before you respond.</h3>
              </div>
              <span className="quiz-count">
                {Object.keys(answers).length}/{questions.length} ANSWERED
              </span>
            </div>

            <div className="arrest-progress-track">
              <div
                className="arrest-progress-fill"
                style={{
                  width: `${(Object.keys(answers).length / questions.length) * 100}%`
                }}
              />
            </div>

            {questions.map((question, index) => (
              <div className="arrest-question" key={index}>
                <span className="question-number">QUESTION 0{index + 1}</span>
                <h4>{question.question}</h4>

                <div className="arrest-options">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[index] === optionIndex
                    const correct = question.answer === optionIndex

                    let optionClass = ''

                    if (submitted && correct) optionClass = 'option-correct'
                    else if (submitted && selected && !correct) optionClass = 'option-incorrect'
                    else if (selected) optionClass = 'option-selected'

                    return (
                      <button
                        type="button"
                        className={`arrest-option ${optionClass}`}
                        key={optionIndex}
                        onClick={() => handleAnswer(index, optionIndex)}
                        disabled={submitted}
                      >
                        <span className="option-letter">
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        <span>{option}</span>
                        {submitted && correct && <span>✓</span>}
                        {submitted && selected && !correct && <span>✕</span>}
                      </button>
                    )
                  })}
                </div>

                {submitted && (
                  <div className="arrest-feedback">
                    <strong>
                      {answers[index] === question.answer
                        ? '✓ Correct!'
                        : '✦ Learn from this:'}
                    </strong>
                    <p>{question.explanation}</p>
                  </div>
                )}
              </div>
            ))}

            {!submitted ? (
              <button
                className="arrest-submit-button"
                onClick={() => setSubmitted(true)}
                disabled={Object.keys(answers).length !== questions.length}
              >
                Submit My Answers →
              </button>
            ) : (
              <div className="arrest-result">
                <span className="result-score">
                  {score}/{questions.length}
                </span>
                <h3>
                  {score === 4
                    ? 'Excellent awareness!'
                    : score >= 2
                      ? 'Good effort! Keep learning.'
                      : 'Keep learning. Stay alert!'}
                </h3>
                <p>
                  {score === 4
                    ? 'You recognized every warning sign. Keep practising safe digital habits!'
                    : 'Review the explanations above and remember these warning signs in real situations.'}
                </p>
                <button className="arrest-submit-button" onClick={restartQuiz}>
                  Try Again ↻
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="arrest-safety-section">
        <div className="arrest-container arrest-safety-container">
          <div>
            <span className="arrest-eyebrow">YOUR ACTION PLAN</span>
            <h2>
              If you receive a suspicious call, <span>remember this.</span>
            </h2>
          </div>

          <div className="arrest-safety-list">
            {[
              'Do not panic or follow threatening instructions.',
              'Never transfer money to a so-called safe account.',
              'Never share OTPs, passwords or banking credentials.',
              'End the suspicious call and verify independently.',
              'Tell a trusted family member or friend.',
              'Report suspected cybercrime through official channels.',
            ].map((item, index) => (
              <div className="arrest-safety-item" key={index}>
                <span>✓</span>
                {item}
              </div>
            ))}
          </div>

          <div className="arrest-report-card">
            <div>
              <span className="arrest-eyebrow">NEED HELP IN INDIA?</span>
              <h3>Report cyber financial fraud immediately.</h3>
              <p>
                Call the national cybercrime helpline or visit the
                official reporting portal.
              </p>
            </div>
            <div className="report-actions">
              <a href="tel:1930" className="report-phone">☎ Call 1930</a>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="report-portal"
              >
                Visit Cybercrime Portal ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="arrest-finish">
        <span>✦</span>
        <h2>Knowledge is stronger than fear.</h2>
        <p>Stay informed. Stay confident. Stay protected.</p>
        <a href="/#threats">← Explore More Cyber Threats</a>
      </section>

    </main>
  )
}

export default DigitalArrest