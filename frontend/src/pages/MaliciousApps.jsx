import { useState } from 'react'
import './MaliciousApps.css'

const questions = [
  {
    question: 'You download a simple wallpaper app, but it requests access to your SMS messages and contacts. What should you do?',
    options: [
      'Allow everything because it is a wallpaper app.',
      'Deny unnecessary permissions and avoid installing it if they are required.',
      'Share the app with friends.',
    ],
    answer: 1,
    explanation: 'A wallpaper app normally does not need access to your SMS messages or contacts. Unnecessary permissions can expose personal information.'
  },
  {
    question: 'Someone sends you an APK file through WhatsApp and asks you to install it to receive a reward. What is the safest response?',
    options: [
      'Install it immediately.',
      'Forward it to more people.',
      'Avoid installing it and verify the source independently.',
    ],
    answer: 2,
    explanation: 'APK files from unknown sources may contain malicious software. Only install applications from trusted sources and verify the developer.'
  },
  {
    question: 'An unfamiliar application suddenly displays advertisements, redirects your browser and drains your battery. What should you suspect?',
    options: [
      'Possible malicious or unwanted application behaviour.',
      'Normal phone performance.',
      'A necessary system update.',
    ],
    answer: 0,
    explanation: 'Unexpected advertisements, redirects and unusual battery usage can indicate suspicious app behaviour. Investigate the app and remove it if necessary.'
  },
  {
    question: 'What should you do if you suspect an application is stealing your information?',
    options: [
      'Ignore the warning.',
      'Review permissions, uninstall the suspicious app and secure affected accounts.',
      'Give the application more permissions.',
    ],
    answer: 1,
    explanation: 'Remove suspicious applications, review permissions, update your device and change potentially exposed passwords from a trusted device.'
  }
]

function MaliciousApps() {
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
    <main className="malware-page">

      <section className="malware-hero">
        <div className="malware-decoration malware-decoration-one" />
        <div className="malware-decoration malware-decoration-two" />

        <div className="malware-container malware-hero-grid">
          <div className="malware-hero-content">
            <span className="malware-badge">
              <span /> CYBER AWARENESS MODULE 03
            </span>

            <h1>
              Not every app
              <br />
              <span>deserves your trust.</span>
            </h1>

            <p>
              A seemingly harmless application can put your personal
              information, privacy and device at risk. Learn how to
              recognize suspicious apps before installing them.
            </p>

            <a href="#malware-learn" className="malware-primary-button">
              Explore App Safety ↓
            </a>

            <div className="malware-hero-note">
              ✦ Check before you install. Protect before you regret.
            </div>
          </div>

          <div className="malware-visual">
            <div className="malware-visual-glow" />

            <div className="malware-phone-card">
              <div className="phone-top">
                <span>YOUR DEVICE</span>
                <span className="phone-status">● PROTECTED</span>
              </div>

              <div className="phone-screen">
                <div className="app-grid">
                  <div className="app-icon app-icon-green">✉</div>
                  <div className="app-icon app-icon-blue">◎</div>
                  <div className="app-icon app-icon-orange">▣</div>
                  <div className="app-icon app-icon-purple">♫</div>
                </div>

                <div className="suspicious-app">
                  <span className="suspicious-app-icon">!</span>
                  <div>
                    <strong>Unknown App</strong>
                    <small>Unusual permissions detected</small>
                  </div>
                  <span className="suspicious-alert">⚠</span>
                </div>

                <div className="permission-preview">
                  <span>REQUESTED PERMISSIONS</span>
                  <div>◉ Contacts access</div>
                  <div>▣ SMS access</div>
                  <div>◉ Microphone access</div>
                </div>
              </div>

              <div className="phone-bottom">
                <span>⌂</span>
                <span>◉</span>
                <span>▤</span>
              </div>
            </div>

            <div className="malware-floating-tag">
              <span>🛡</span>
              <div>
                <strong>Think Before Installing</strong>
                <small>Your privacy matters.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="malware-fact-strip">
        <div>
          <strong>VERIFY</strong>
          <span>Check the developer</span>
        </div>
        <div>
          <strong>REVIEW</strong>
          <span>Understand permissions</span>
        </div>
        <div>
          <strong>PROTECT</strong>
          <span>Secure your device</span>
        </div>
      </section>

      <section className="malware-section" id="malware-learn">
        <div className="malware-container">
          <div className="malware-section-heading">
            <span className="malware-eyebrow">UNDERSTAND THE THREAT</span>
            <h2>
              What are <span>Malicious Applications?</span>
            </h2>
            <p>
              Malicious applications are software programs designed
              to perform harmful or unauthorized activities, such as
              stealing information, spying on users or compromising
              device security.
            </p>
          </div>

          <div className="malware-explanation-card">
            <div className="malware-explanation-icon">▣</div>
            <div>
              <h3>Looks harmless. Behaves differently.</h3>
              <p>
                Some harmful apps disguise themselves as games,
                utilities, photo editors or other everyday tools.
                Their appearance alone cannot establish whether
                an application is safe.
              </p>
            </div>
          </div>

          <div className="malware-section-heading malware-types-heading">
            <span className="malware-eyebrow">KNOW THE DIFFERENT THREATS</span>
            <h2>
              Types of <span>malicious software.</span>
            </h2>
          </div>

          <div className="malware-types-grid">
            {[
              ['🐴', 'Trojan Applications', 'Disguise themselves as legitimate software while performing harmful activities.'],
              ['🕵', 'Spyware', 'Secretly collects information about a user or their device.'],
              ['🔒', 'Ransomware', 'Can lock or encrypt files and demand payment for their release.'],
              ['📢', 'Adware', 'Displays intrusive advertisements and may track user activity.'],
              ['🪱', 'Worms', 'Can spread between systems without requiring the same user action as many other threats.'],
              ['⌨', 'Keyloggers', 'Record keystrokes and may capture sensitive information such as passwords.'],
            ].map(([icon, title, description]) => (
              <article className="malware-type-card" key={title}>
                <span className="malware-type-icon">{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="malware-permission-section">
        <div className="malware-container">
          <div className="malware-section-heading">
            <span className="malware-eyebrow">UNDERSTAND APP PERMISSIONS</span>
            <h2>
              Is the app asking for <span>too much?</span>
            </h2>
            <p>
              App permissions control which parts of your device an
              application can access. Always consider whether a
              permission is necessary for the app's actual purpose.
            </p>
          </div>

          <div className="permission-grid">
            {[
              ['▣', 'Contacts', 'Can expose saved names, phone numbers and contact information.'],
              ['✉', 'SMS', 'Can expose messages and, depending on access, sensitive verification information.'],
              ['◉', 'Camera', 'Can allow an app to capture images or video when access is granted.'],
              ['🎙', 'Microphone', 'Can allow audio recording when access is granted.'],
              ['⌖', 'Location', 'Can reveal where you are or where you have been.'],
              ['♿', 'Accessibility', 'Powerful access that can be abused to observe or interact with device content.'],
            ].map(([icon, title, description]) => (
              <article className="permission-card" key={title}>
                <span>{icon}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="permission-reminder">
            <span>✦</span>
            <p>
              A permission is not automatically dangerous. Its purpose
              should make sense for the application's features.
            </p>
          </div>
        </div>
      </section>

      <section className="malware-apk-section">
        <div className="malware-container malware-apk-grid">
          <div>
            <span className="malware-eyebrow">APK SAFETY AWARENESS</span>
            <h2>
              Think twice before installing an <span>unknown APK.</span>
            </h2>
            <p>
              APK is the Android application package format. Installing
              an APK from outside an official app store is sometimes
              called sideloading. It can be legitimate, but unknown or
              untrusted APK files may contain harmful software.
            </p>

            <div className="apk-warning-list">
              {[
                'Avoid APK files shared by unknown people.',
                'Be cautious of apps promising unrealistic rewards.',
                'Verify the developer and the source.',
                'Review requested permissions before installation.',
                'Keep Google Play Protect and device security features enabled.',
              ].map((item, index) => (
                <div key={index}>
                  <span>✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="apk-illustration">
            <div className="apk-file">
              <span className="apk-file-icon">APK</span>
              <strong>Unknown_App.apk</strong>
              <small>Application package</small>
              <div className="apk-warning-label">⚠ VERIFY SOURCE</div>
            </div>
            <div className="apk-shield">🛡</div>
            <div className="apk-caption">
              <strong>Trust is earned.</strong>
              <span>Not every download is safe.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="malware-scenario-section">
        <div className="malware-container malware-scenario-grid">
          <div className="malware-scenario-content">
            <span className="malware-eyebrow">REAL-LIFE AWARENESS SCENARIO</span>
            <h2>
              A free app with a <span>hidden cost.</span>
            </h2>
            <p>
              Consider this fictional example of how a suspicious
              application might trick someone.
            </p>

            <div className="malware-scenario-message">
              <span>UNKNOWN MESSAGE</span>
              <p>
                Download this special version of your favourite app.
                It is unavailable on the Play Store, but you can install
                it using this APK file!
              </p>
              <div className="scenario-link-warning">
                ⚠ Unknown download source
              </div>
            </div>
          </div>

          <div className="malware-scenario-reveal">
            <span className="scenario-shield">🔍</span>
            <span className="malware-eyebrow">WHAT SHOULD YOU DO?</span>
            <h3>Pause before installing.</h3>
            <p>
              Do not install an application just because someone
              recommends it. Verify the source, developer and app
              permissions first.
            </p>
            <div className="malware-scenario-tip">
              ✓ When in doubt, don't install.
            </div>
          </div>
        </div>
      </section>

      <section className="malware-warning-section">
        <div className="malware-container">
          <div className="malware-section-heading">
            <span className="malware-eyebrow">RECOGNIZE SUSPICIOUS BEHAVIOUR</span>
            <h2>
              Warning signs your <span>device may show.</span>
            </h2>
          </div>

          <div className="malware-signs-grid">
            {[
              ['🔋', 'Unusual battery drain', 'Your battery drains unusually quickly without an obvious reason.'],
              ['📢', 'Unexpected advertisements', 'Pop-ups or advertisements appear even when you are not using the app.'],
              ['📱', 'Unknown applications', 'Apps appear on your device that you do not remember installing.'],
              ['🌐', 'Unexpected redirects', 'Your browser opens unfamiliar websites without your action.'],
              ['📊', 'Unusual data usage', 'An application uses significantly more mobile data than expected.'],
              ['🔐', 'Suspicious permission requests', 'An app requests access unrelated to its advertised purpose.'],
            ].map(([icon, title, description]) => (
              <article className="malware-sign-card" key={title}>
                <span>{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="malware-response-section">
        <div className="malware-container">
          <div className="malware-section-heading">
            <span className="malware-eyebrow">TAKE ACTION</span>
            <h2>
              What if you already installed a <span>suspicious app?</span>
            </h2>
          </div>

          <div className="malware-response-list">
            {[
              ['01', 'Disconnect if necessary', 'If the device is showing signs of active compromise, disconnect it from the internet while you assess the situation.'],
              ['02', 'Review app permissions', 'Check your device settings for suspicious applications and unnecessary access.'],
              ['03', 'Uninstall suspicious apps', 'Remove the application if it is not trusted. If it cannot be removed, seek help from a trusted device-support professional.'],
              ['04', 'Secure your accounts', 'From a trusted device, change exposed passwords and contact your bank if financial information may be affected.'],
              ['05', 'Update and scan', 'Install security updates and use reputable device security tools.'],
              ['06', 'Report the incident', 'If money or sensitive information has been stolen, contact your bank and report the incident through official cybercrime channels.'],
            ].map(([number, title, description]) => (
              <article className="malware-response-item" key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="malware-quiz-section" id="malware-quiz">
        <div className="malware-container">
          <div className="malware-section-heading">
            <span className="malware-eyebrow">TEST YOUR KNOWLEDGE</span>
            <h2>
              Can you identify <span>the danger?</span>
            </h2>
            <p>
              Answer all four questions and check your application
              safety awareness.
            </p>
          </div>

          <div className="malware-quiz-card">
            <div className="malware-quiz-header">
              <div>
                <span className="quiz-label">MALICIOUS APPS CHALLENGE</span>
                <h3>Make the safer choice.</h3>
              </div>
              <span className="quiz-count">
                {Object.keys(answers).length}/{questions.length} ANSWERED
              </span>
            </div>

            <div className="malware-progress-track">
              <div
                className="malware-progress-fill"
                style={{
                  width: `${(Object.keys(answers).length / questions.length) * 100}%`
                }}
              />
            </div>

            {questions.map((question, index) => (
              <div className="malware-question" key={index}>
                <span className="question-number">QUESTION 0{index + 1}</span>
                <h4>{question.question}</h4>

                <div className="malware-options">
                  {question.options.map((option, optionIndex) => {
                    const selected = answers[index] === optionIndex
                    const correct = question.answer === optionIndex

                    let optionClass = ''

                    if (submitted && correct) optionClass = 'malware-option-correct'
                    else if (submitted && selected && !correct) optionClass = 'malware-option-incorrect'
                    else if (selected) optionClass = 'malware-option-selected'

                    return (
                      <button
                        type="button"
                        className={`malware-option ${optionClass}`}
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
                  <div className="malware-feedback">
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
                className="malware-submit-button"
                onClick={() => setSubmitted(true)}
                disabled={Object.keys(answers).length !== questions.length}
              >
                Submit My Answers →
              </button>
            ) : (
              <div className="malware-result">
                <span className="result-score">
                  {score}/{questions.length}
                </span>
                <h3>
                  {score === 4
                    ? 'Excellent digital awareness!'
                    : score >= 2
                      ? 'Good effort! Keep learning.'
                      : 'Keep learning. Stay protected!'}
                </h3>
                <p>
                  {score === 4
                    ? 'You recognized all the application safety warning signs!'
                    : 'Review the explanations and practise safer app installation habits.'}
                </p>
                <button className="malware-submit-button" onClick={restartQuiz}>
                  Try Again ↻
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="malware-final-section">
        <div className="malware-container">
          <span className="malware-eyebrow">YOUR DEVICE. YOUR PRIVACY.</span>
          <h2>Install wisely. Stay secure.</h2>
          <p>
            A few seconds of checking can protect your personal
            information and digital life.
          </p>

          <div className="malware-final-actions">
            <a href="https://support.google.com/googleplay/answer/2812853"
              target="_blank" rel="noreferrer">
              Learn about Google Play Protect ↗
            </a>
            <a href="/#threats">← Explore All Cyber Threats</a>
          </div>
        </div>
      </section>

    </main>
  )
}

export default MaliciousApps