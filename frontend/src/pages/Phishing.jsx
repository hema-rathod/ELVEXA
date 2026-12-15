import { useState } from 'react'
import './Phishing.css'

const warningSigns = [
  {
    icon: '⚠️',
    title: 'Urgent Language',
    description: 'Messages threatening immediate account suspension or financial loss.',
  },
  {
    icon: '🔗',
    title: 'Suspicious Links',
    description: 'Unexpected links leading to unfamiliar or misleading websites.',
  },
  {
    icon: '🔐',
    title: 'Sensitive Information',
    description: 'Requests for passwords, OTPs, PINs or banking details.',
  },
  {
    icon: '🎭',
    title: 'Fake Identity',
    description: 'Messages pretending to come from banks, companies or government agencies.',
  },
]

const questions = [
  {
    message: 'URGENT! Your bank account will be blocked today. Click this unfamiliar link immediately to verify your account.',
    options: ['Legitimate message', 'Suspicious message'],
    correct: 1,
    explanation: 'The message creates urgency and asks you to visit an unfamiliar link. These are common phishing warning signs.',
  },
  {
    message: 'You have received an unexpected prize! Share your bank details and OTP to claim your reward.',
    options: ['Legitimate message', 'Suspicious message'],
    correct: 1,
    explanation: 'Legitimate organizations should never ask you to share your OTP or banking password to claim a prize.',
  },
  {
    message: 'You receive an unexpected email asking you to download an attachment to unlock your account.',
    options: ['Legitimate message', 'Suspicious message'],
    correct: 1,
    explanation: 'Unexpected attachments can contain malicious files. Verify the sender through an official channel before opening anything.',
  },
]

function Phishing() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[currentQuestion]

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return

    setSelectedAnswer(index)

    if (index === question.correct) {
      setScore((previous) => previous + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion === questions.length - 1) {
      setFinished(true)
    } else {
      setCurrentQuestion((previous) => previous + 1)
      setSelectedAnswer(null)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <div className="phishing-page">

      {/* HERO */}

      <section className="phishing-hero">
        <div className="phishing-hero-content">

          <span className="phishing-eyebrow">
            ELVEXA / CYBER AWARENESS
          </span>

          <span className="phishing-tag">
            ✉ MESSAGE & LINK SAFETY
          </span>

          <h1>
            Don't take the bait.
            <br />
            <span>Spot the Phish.</span>
          </h1>

          <p>
            Not every email is genuine. Not every link is safe.
            Learn how cybercriminals trick people into revealing
            their personal and financial information.
          </p>

          <a href="#phishing-learn" className="phishing-button">
            Start Learning →
          </a>

        </div>

        <div className="phishing-hero-visual">
          <div className="phishing-envelope">
            <span>✉</span>
            <div className="phishing-alert">!</div>
          </div>

          <div className="phishing-floating">
            <span>⚠️</span>
            <div>
              <strong>Suspicious Message</strong>
              <small>Think before you click.</small>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="phishing-intro" id="phishing-learn">

        <div className="phishing-section-heading">
          <span className="phishing-label">01 / UNDERSTAND</span>

          <h2>
            What exactly is
            <span> Phishing?</span>
          </h2>
        </div>

        <div className="phishing-intro-content">
          <p>
            Phishing is a type of cyberattack in which criminals
            impersonate trusted individuals or organizations to
            trick people into revealing sensitive information.
          </p>

          <p>
            Attackers commonly use fraudulent emails, text messages,
            websites and social media messages to steal passwords,
            banking details and personal information.
          </p>

          <div className="phishing-fact">
            <span>💡</span>
            <p>
              Remember: A familiar logo or official-looking message
              does not automatically make a communication genuine.
            </p>
          </div>
        </div>

      </section>

      {/* WARNING SIGNS */}

      <section className="phishing-signs">

        <div className="phishing-section-heading centered">
          <span className="phishing-label">02 / IDENTIFY</span>

          <h2>
            Four warning signs
            <span> to watch for.</span>
          </h2>

          <p>
            Learn to recognize the tricks commonly used in phishing attempts.
          </p>
        </div>

        <div className="phishing-sign-grid">

          {warningSigns.map((item, index) => (
            <article className="phishing-sign-card" key={item.title}>

              <span className="sign-number">
                0{index + 1}
              </span>

              <div className="sign-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </article>
          ))}

        </div>

      </section>

      {/* EXAMPLES */}

      <section className="phishing-example">

        <div>
          <span className="phishing-label">03 / REAL-WORLD EXAMPLE</span>

          <h2>
            Can you recognize
            <span> a phishing message?</span>
          </h2>

          <p>
            Imagine receiving this unexpected message on your phone.
            Would you trust it?
          </p>
        </div>

        <div className="fake-message">

          <div className="fake-message-header">
            <span>Unknown Sender</span>
            <span className="fake-warning">SUSPICIOUS</span>
          </div>

          <div className="fake-message-body">
            <strong>ACCOUNT SECURITY ALERT!</strong>

            <p>
              Your account has been temporarily restricted.
              Verify your identity immediately using the link below.
            </p>

            <div className="fake-link">
              example-suspicious-link.test
            </div>

            <small>Illustrative example — not a real banking message.</small>
          </div>

          <div className="fake-message-footer">
            ⚠ Never share your OTP or password.
          </div>

        </div>

      </section>

      {/* INTERACTIVE QUIZ */}

      <section className="phishing-quiz">

        <div className="phishing-section-heading centered">
          <span className="phishing-label">04 / TEST YOUR KNOWLEDGE</span>

          <h2>
            Think you can
            <span> spot the scam?</span>
          </h2>

          <p>
            Test your phishing awareness with these three scenarios.
          </p>
        </div>

        <div className="quiz-container">

          {!finished ? (
            <>
              <div className="quiz-progress">
                <span>
                  QUESTION {currentQuestion + 1} OF {questions.length}
                </span>

                <span>
                  Score: {score}/{questions.length}
                </span>
              </div>

              <div className="quiz-progress-track">
                <div
                  style={{
                    width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              <h3>What would you do?</h3>

              <div className="quiz-message">
                <span>📩 MESSAGE RECEIVED</span>
                <p>{question.message}</p>
              </div>

              <div className="quiz-options">

                {question.options.map((option, index) => (
                  <button
                    key={option}
                    className={`quiz-option ${
                      selectedAnswer !== null && index === question.correct
                        ? 'correct'
                        : selectedAnswer === index
                          ? 'incorrect'
                          : ''
                    }`}
                    onClick={() => handleAnswer(index)}
                    disabled={selectedAnswer !== null}
                  >
                    {option}
                    <span>{selectedAnswer !== null && index === question.correct ? '✓' : '→'}</span>
                  </button>
                ))}

              </div>

              {selectedAnswer !== null && (
                <div className="quiz-feedback">
                  <strong>
                    {selectedAnswer === question.correct
                      ? 'Excellent! Correct answer.'
                      : 'Not quite! Learn from this example.'}
                  </strong>

                  <p>{question.explanation}</p>

                  <button
                    className="phishing-button"
                    onClick={nextQuestion}
                  >
                    {currentQuestion === questions.length - 1
                      ? 'View Results →'
                      : 'Next Question →'}
                  </button>
                </div>
              )}

            </>
          ) : (

            <div className="quiz-result">
              <span className="result-icon">🏆</span>

              <h3>Challenge Completed!</h3>

              <p>
                You scored {score} out of {questions.length}.
              </p>

              <strong>
                {score === 3
                  ? 'Outstanding! You have a sharp eye for phishing.'
                  : score === 2
                    ? 'Good work! Keep strengthening your awareness.'
                    : 'Keep learning! Recognizing warning signs takes practice.'}
              </strong>

              <button
                className="phishing-button"
                onClick={restartQuiz}
              >
                Try Again ↻
              </button>
            </div>

          )}

        </div>

      </section>

      {/* SAFETY CHECKLIST */}

      <section className="phishing-checklist">

        <div className="phishing-checklist-content">

          <span className="phishing-label">05 / STAY PROTECTED</span>

          <h2>
            Pause. Verify.
            <span> Then act.</span>
          </h2>

          <p>
            Follow these basic precautions whenever you receive
            an unexpected message.
          </p>

          <ul>
            <li>✓ Don't click unexpected or suspicious links.</li>
            <li>✓ Verify the sender through official channels.</li>
            <li>✓ Never share OTPs, passwords or PINs.</li>
            <li>✓ Avoid downloading unexpected attachments.</li>
            <li>✓ Report suspected cybercrime through official channels.</li>
          </ul>

          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="phishing-button"
          >
            Visit Cyber Crime Portal ↗
          </a>

        </div>

      </section>

    </div>
  )
}

export default Phishing