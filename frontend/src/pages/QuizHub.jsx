import { useRef, useState } from 'react'
import { api } from '../services/api'
import '../components/QuizHub.css'

const quizData = {
  Phishing: {
    Beginner: [
      {
        question: 'What is phishing?',
        options: [
          'A method of improving internet speed',
          'A scam used to steal sensitive information',
          'A type of computer hardware',
          'A secure login method',
        ],
        answer: 1,
        explanation: 'Phishing is a cyberattack where criminals impersonate trusted sources to steal personal or financial information.',
      },
      {
        question: 'Which message should make you suspicious?',
        options: [
          'Your monthly newsletter is ready',
          'Your order has been shipped',
          'Your bank account will be blocked unless you act immediately',
          'Your friend sent you a photo',
        ],
        answer: 2,
        explanation: 'Urgent threats designed to make you panic are a common phishing warning sign.',
      },
      {
        question: 'What should you check before clicking a link?',
        options: [
          'The website address',
          'The message colour',
          'The sender’s profile picture',
          'The number of words',
        ],
        answer: 0,
        explanation: 'Always inspect the actual destination and verify that the domain belongs to the legitimate organisation.',
      },
    ],

    Intermediate: [
      {
        question: 'What is spear phishing?',
        options: [
          'A random advertisement',
          'A targeted phishing attack against a specific person or organisation',
          'A computer virus',
          'A secure email protocol',
        ],
        answer: 1,
        explanation: 'Spear phishing uses personalised information to make fraudulent messages appear more believable.',
      },
      {
        question: 'Why can HTTPS websites still be fraudulent?',
        options: [
          'HTTPS always means a website is fake',
          'HTTPS only encrypts the connection; it does not guarantee legitimacy',
          'HTTPS disables antivirus software',
          'HTTPS hides every website address',
        ],
        answer: 1,
        explanation: 'A scam website can also use HTTPS. Always verify the domain and the organisation behind it.',
      },
      {
        question: 'What is email spoofing?',
        options: [
          'Encrypting an email',
          'Changing an email attachment',
          'Faking the sender information to appear trustworthy',
          'Deleting spam emails',
        ],
        answer: 2,
        explanation: 'Email spoofing manipulates sender details to make a fraudulent email look like it came from a trusted source.',
      },
    ],

    Advanced: [
      {
        question: 'Which technique helps detect a deceptive domain?',
        options: [
          'Checking only the website logo',
          'Inspecting the registered domain and subdomain structure',
          'Counting the images on the page',
          'Checking the page background colour',
        ],
        answer: 1,
        explanation: 'Attackers may use misleading subdomains or lookalike characters. Identify the actual registered domain before trusting a website.',
      },
      {
        question: 'What is business email compromise (BEC)?',
        options: [
          'A hardware failure in a business',
          'An attack involving impersonation or compromise of business email accounts',
          'A normal email backup',
          'A software update',
        ],
        answer: 1,
        explanation: 'BEC attacks exploit trusted business relationships to trick employees into transferring money or revealing sensitive information.',
      },
      {
        question: 'What is the safest response to a suspected phishing email?',
        options: [
          'Reply asking whether it is genuine',
          'Open the attachment in another browser',
          'Verify through an independent official channel and report it',
          'Forward it to friends',
        ],
        answer: 2,
        explanation: 'Do not interact with suspicious content. Verify independently and report the message through the appropriate channel.',
      },
    ],
  },

  'Digital Arrest': {
    Beginner: [
      {
        question: 'What is a digital arrest scam?',
        options: [
          'An official online court hearing',
          'A fraud where criminals impersonate authorities and threaten victims',
          'A digital identity card',
          'An online police complaint',
        ],
        answer: 1,
        explanation: 'Scammers impersonate police or government officials and use fear to manipulate victims.',
      },
      {
        question: 'Can someone be legally arrested through a video call?',
        options: [
          'Yes, whenever an officer says so',
          'Yes, after paying a fine',
          'No, a video call itself cannot place someone under arrest',
          'Only at night',
        ],
        answer: 2,
        explanation: 'A video call is not a legal arrest procedure. Never trust threats made through unsolicited calls.',
      },
      {
        question: 'What should you do if a caller demands money to avoid arrest?',
        options: [
          'Pay immediately',
          'Share your bank details',
          'End the call and verify through official authorities',
          'Install the app they recommend',
        ],
        answer: 2,
        explanation: 'Do not transfer money. End the interaction and independently contact the relevant official authority.',
      },
    ],

    Intermediate: [
      {
        question: 'Why do scammers ask victims to remain on video calls?',
        options: [
          'To improve internet speed',
          'To isolate victims and prevent them from seeking help',
          'To verify camera quality',
          'To complete a normal interview',
        ],
        answer: 1,
        explanation: 'Keeping victims connected helps scammers maintain psychological pressure and control.',
      },
      {
        question: 'Which is a major warning sign of a digital arrest scam?',
        options: [
          'A written government notice received through verified channels',
          'A demand for money into a personal bank account',
          'A publicly listed police station number',
          'A scheduled appointment at an official office',
        ],
        answer: 1,
        explanation: 'Demands for money to avoid arrest are a major fraud warning sign.',
      },
      {
        question: 'What is the safest way to verify an officer’s identity?',
        options: [
          'Trust the uniform shown on camera',
          'Trust the caller ID',
          'Contact the department using independently verified official contact details',
          'Ask the caller to send a payment link',
        ],
        answer: 2,
        explanation: 'Uniforms, caller IDs and documents can be faked. Verify independently using official contact information.',
      },
    ],

    Advanced: [
      {
        question: 'Which psychological technique is commonly used in digital arrest scams?',
        options: [
          'Positive reinforcement only',
          'Fear, urgency and authority impersonation',
          'Random entertainment',
          'Technical troubleshooting',
        ],
        answer: 1,
        explanation: 'Scammers combine intimidation, urgency and false authority to make victims act without thinking.',
      },
      {
        question: 'A caller sends a link to install an application for a supposed investigation. What is the risk?',
        options: [
          'It automatically verifies the caller',
          'It may install malicious software or enable remote access',
          'It guarantees legal protection',
          'It improves device security',
        ],
        answer: 1,
        explanation: 'Unverified applications can expose messages, financial information and device activity.',
      },
      {
        question: 'If money has already been transferred to a suspected scammer in India, what should you do first?',
        options: [
          'Wait several days',
          'Delete all messages',
          'Immediately call 1930 and report the incident through official channels',
          'Pay another amount to recover the money',
        ],
        answer: 2,
        explanation: 'Call India’s cyber financial fraud helpline 1930 as soon as possible and report the incident at the National Cyber Crime Reporting Portal.',
      },
    ],
  },

  'Malicious Apps': {
    Beginner: [
      {
        question: 'What is a malicious application?',
        options: [
          'An app that helps organise files',
          'An application designed to harm, spy on or exploit users',
          'A normal system update',
          'A photo editing application',
        ],
        answer: 1,
        explanation: 'Malicious applications can steal information, spy on users, display harmful advertisements or damage devices.',
      },
      {
        question: 'Which is the safest place to download mobile applications?',
        options: [
          'Unknown links in messages',
          'Random websites',
          'Official app stores, after checking the developer and app details',
          'Unverified APK-sharing groups',
        ],
        answer: 2,
        explanation: 'Official stores provide additional security checks, although you should still verify the app and its developer.',
      },
      {
        question: 'Why should you review app permissions?',
        options: [
          'To make the app colourful',
          'To understand what information and device features the app can access',
          'To increase screen brightness',
          'To improve battery colour',
        ],
        answer: 1,
        explanation: 'Permissions control access to sensitive features such as contacts, camera, microphone and location.',
      },
    ],

    Intermediate: [
      {
        question: 'What does spyware do?',
        options: [
          'Improves internet speed',
          'Secretly monitors or collects user information',
          'Creates secure backups',
          'Blocks every advertisement',
        ],
        answer: 1,
        explanation: 'Spyware secretly collects information about a user or device without appropriate consent.',
      },
      {
        question: 'What is a Trojan application?',
        options: [
          'An app disguised as legitimate software that performs harmful actions',
          'A normal operating system',
          'A secure password manager',
          'A device cleaning feature',
        ],
        answer: 0,
        explanation: 'Trojans disguise themselves as legitimate software to trick users into installing them.',
      },
      {
        question: 'An ordinary calculator app requests access to your SMS and contacts. What should you do?',
        options: [
          'Grant all permissions',
          'Ignore the permissions',
          'Question why those permissions are necessary and avoid the app if unjustified',
          'Share your password',
        ],
        answer: 2,
        explanation: 'Permissions should match the app’s purpose. Unnecessary access to sensitive data is a warning sign.',
      },
    ],

    Advanced: [
      {
        question: 'What is a keylogger?',
        options: [
          'A tool that records keystrokes',
          'A device battery monitor',
          'A secure browser',
          'A file compression tool',
        ],
        answer: 0,
        explanation: 'Keyloggers capture keyboard input and may expose passwords, messages and other sensitive information.',
      },
      {
        question: 'What makes ransomware particularly dangerous?',
        options: [
          'It changes wallpaper only',
          'It can encrypt files and demand payment for their recovery',
          'It improves file organisation',
          'It automatically updates applications',
        ],
        answer: 1,
        explanation: 'Ransomware can deny access to important files by encrypting them and demanding a ransom.',
      },
      {
        question: 'What is the safest immediate response if you suspect an app is malicious?',
        options: [
          'Grant it additional permissions',
          'Share it with friends',
          'Stop interacting with it, disconnect from networks if necessary, and seek trusted security assistance',
          'Enter banking credentials to test it',
        ],
        answer: 2,
        explanation: 'Avoid further interaction, protect sensitive accounts from a separate trusted device if needed, and follow reputable device-security guidance.',
      },
    ],
  },
}

const categories = [
  {
    name: 'Phishing',
    icon: '✉️',
    color: 'teal',
    description: 'Identify fake emails, suspicious links and online deception.',
  },
  {
    name: 'Digital Arrest',
    icon: '⚖️',
    color: 'coral',
    description: 'Recognise impersonation, intimidation and financial fraud.',
  },
  {
    name: 'Malicious Apps',
    icon: '📱',
    color: 'blue',
    description: 'Understand malware, app permissions and device safety.',
  },
]

const levels = ['Beginner', 'Intermediate', 'Advanced']

function QuizHub() {
  const [category, setCategory] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState([])

  const [saveStatus, setSaveStatus] = useState('')
  const saveStarted = useRef(false)

  const questions = category && difficulty
    ? quizData[category][difficulty]
    : []

  const currentQuestion = questions[questionIndex]

  const startQuiz = (selectedCategory, selectedDifficulty) => {
    setCategory(selectedCategory)
    setDifficulty(selectedDifficulty)
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setAnswers([])
    setFinished(false)
    setSaveStatus('')
    saveStarted.current = false
  }

  const chooseAnswer = (index) => {
    if (selectedAnswer !== null) return

    setSelectedAnswer(index)

    const correct = index === currentQuestion.answer

    if (correct) {
      setScore((previous) => previous + 1)
    }

    setAnswers((previous) => [
      ...previous,
      {
        correct,
        question: currentQuestion.question,
      },
    ])
  }

  const nextQuestion = async () => {
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((previous) => previous + 1)
      setSelectedAnswer(null)
      return
    }

    setFinished(true)

    const token =
      localStorage.getItem('elvexa_token') ||
      sessionStorage.getItem('elvexa_token')

    if (!token) {
      setSaveStatus('login')
      return
    }

    if (saveStarted.current) return

    saveStarted.current = true
    setSaveStatus('saving')

    try {
      await api.post('/quizzes/attempts', {
        category,
        difficulty,
        score,
        total_questions: questions.length,
      })

      setSaveStatus('saved')
    } catch (error) {
      setSaveStatus('error')
    }
  }

  const resetQuiz = () => {
    setCategory('')
    setDifficulty('')
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setAnswers([])
    setFinished(false)
    setSaveStatus('')
    saveStarted.current = false
  }

  const percentage = questions.length
    ? Math.round((score / questions.length) * 100)
    : 0

  return (
    <main className="quiz-page">

      {/* HERO SECTION */}

      <section className="quiz-hero">

        <div className="quiz-hero-content">

          <span className="quiz-eyebrow">
            ELVEXA • LEARN THROUGH ACTION
          </span>

          <h1>
            Think Smart.
            <span> Stay Cyber Safe.</span>
          </h1>

          <p>
            Test your cyber awareness, challenge your instincts and learn
            to recognise digital threats before they catch you.
          </p>

          <div className="quiz-hero-stats">
            <div>
              <strong>3</strong>
              <span>Quiz categories</span>
            </div>

            <div>
              <strong>3</strong>
              <span>Difficulty levels</span>
            </div>

            <div>
              <strong>27</strong>
              <span>Learning questions</span>
            </div>
          </div>

        </div>

        <div className="quiz-hero-art" aria-hidden="true">
          <div className="quiz-orbit orbit-one"></div>
          <div className="quiz-orbit orbit-two"></div>
          <div className="quiz-trophy">🏆</div>
          <span className="quiz-float float-one">✦</span>
          <span className="quiz-float float-two">✓</span>
          <span className="quiz-float float-three">★</span>
        </div>

      </section>

      {/* CATEGORY SELECTION */}

      {!category && (
        <section className="quiz-selection">

          <div className="quiz-section-heading">
            <span>YOUR LEARNING JOURNEY</span>
            <h2>Choose your challenge</h2>
            <p>Select a cybersecurity topic to begin.</p>
          </div>

          <div className="quiz-category-grid">

            {categories.map((item) => (
              <button
                className={`quiz-category-card ${item.color}`}
                key={item.name}
                onClick={() => setCategory(item.name)}
              >
                <span className="quiz-category-icon">
                  {item.icon}
                </span>

                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <span className="quiz-card-action">
                  Explore quiz →
                </span>
              </button>
            ))}

          </div>

        </section>
      )}

      {/* DIFFICULTY SELECTION */}

      {category && !difficulty && (
        <section className="quiz-selection">

          <button
            className="quiz-back-button"
            onClick={() => setCategory('')}
          >
            ← All categories
          </button>

          <div className="quiz-section-heading">
            <span>SELECT YOUR LEVEL</span>
            <h2>{category} Challenge</h2>
            <p>Choose the difficulty that matches your confidence.</p>
          </div>

          <div className="quiz-level-grid">

            {levels.map((level, index) => (
              <button
                className={`quiz-level-card level-${index + 1}`}
                key={level}
                onClick={() => startQuiz(category, level)}
              >
                <span>{['🌱', '⚡', '🔥'][index]}</span>

                <h3>{level}</h3>

                <p>
                  {[
                    'Build your cybersecurity foundations.',
                    'Apply your knowledge to real-world situations.',
                    'Challenge yourself with advanced scenarios.',
                  ][index]}
                </p>

                <strong>Start challenge →</strong>
              </button>
            ))}

          </div>

        </section>
      )}

      {/* QUIZ QUESTIONS */}

      {category && difficulty && !finished && currentQuestion && (
        <section className="quiz-play-area">

          <div className="quiz-play-top">

            <div>
              <span>{category}</span>
              <h2>{difficulty} Challenge</h2>
            </div>

            <button
              className="quiz-exit-button"
              onClick={resetQuiz}
            >
              Exit quiz ✕
            </button>

          </div>

          <div className="quiz-progress-info">
            <span>
              Question {questionIndex + 1} of {questions.length}
            </span>

            <span>
              {Math.round(
                ((questionIndex + 1) / questions.length) * 100
              )}% completed
            </span>
          </div>

          <div className="quiz-progress-track">

            <div
              className="quiz-progress-fill"
              style={{
                width: `${
                  ((questionIndex + 1) / questions.length) * 100
                }%`,
              }}
            ></div>

          </div>

          <article className="quiz-question-card">

            <span className="quiz-question-label">
              QUESTION {questionIndex + 1}
            </span>

            <h3>{currentQuestion.question}</h3>

            <div className="quiz-options">

              {currentQuestion.options.map((option, index) => {

                let className = 'quiz-option'

                if (selectedAnswer !== null) {
                  if (index === currentQuestion.answer) {
                    className += ' correct'
                  } else if (index === selectedAnswer) {
                    className += ' incorrect'
                  }
                }

                return (
                  <button
                    key={index}
                    className={className}
                    onClick={() => chooseAnswer(index)}
                    disabled={selectedAnswer !== null}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span>{option}</span>

                    {selectedAnswer !== null &&
                      index === currentQuestion.answer && (
                        <strong>✓</strong>
                      )}

                    {selectedAnswer === index &&
                      index !== currentQuestion.answer && (
                        <strong>✕</strong>
                      )}

                  </button>
                )
              })}

            </div>

            {/* ANSWER EXPLANATION */}

            {selectedAnswer !== null && (
              <div
                className={`quiz-explanation ${
                  selectedAnswer === currentQuestion.answer
                    ? 'explanation-correct'
                    : 'explanation-wrong'
                }`}
              >
                <strong>
                  {selectedAnswer === currentQuestion.answer
                    ? '✓ Excellent! Correct answer.'
                    : '✕ Not quite! Learn from this.'}
                </strong>

                <p>{currentQuestion.explanation}</p>
              </div>
            )}

            {/* NEXT QUESTION */}

            {selectedAnswer !== null && (
              <button
                className="quiz-next-button"
                onClick={nextQuestion}
              >
                {questionIndex + 1 === questions.length
                  ? 'View my results →'
                  : 'Next question →'}
              </button>
            )}

          </article>

        </section>
      )}

      {/* QUIZ RESULTS */}

      {finished && (
        <section className="quiz-results">

          <div className="quiz-result-icon">
            {percentage >= 80
              ? '🏆'
              : percentage >= 50
                ? '🌟'
                : '💪'}
          </div>

          <span className="quiz-result-label">
            CHALLENGE COMPLETED
          </span>

          <h2>
            {percentage >= 80
              ? 'Outstanding work!'
              : percentage >= 50
                ? 'Great effort!'
                : 'Keep learning!'}
          </h2>

          <p className="quiz-result-description">
            You've completed the {category} {difficulty} challenge.
          </p>

          <div className="quiz-score-circle">
            <strong>{percentage}%</strong>
            <span>Your score</span>
          </div>

          <div className="quiz-result-stats">
            <div>
              <strong>{score}</strong>
              <span>Correct</span>
            </div>

            <div>
              <strong>{questions.length - score}</strong>
              <span>Incorrect</span>
            </div>

            <div>
              <strong>{questions.length}</strong>
              <span>Total</span>
            </div>
          </div>

          <div className="quiz-result-message">
            {percentage >= 80
              ? 'You have a strong understanding of this topic. Keep applying these safety habits!'
              : percentage >= 50
                ? 'You are making progress. Review the explanations and try again to strengthen your knowledge.'
                : 'Every mistake is a learning opportunity. Revisit the awareness module and give it another try.'}
          </div>

          {/* SAVE RESULT STATUS */}

          <p
            className="quiz-session-note"
            aria-live="polite"
          >
            {saveStatus === 'saving' &&
              'Saving your result to your ELVEXA account...'}

            {saveStatus === 'saved' &&
              '✓ Your quiz result has been saved to your ELVEXA account.'}

            {saveStatus === 'login' &&
              'Want to track your progress? Sign in before taking a quiz to save your results.'}

            {saveStatus === 'error' &&
              'Your result could not be saved. Please check your connection and sign in again if needed.'}
          </p>

          <div className="quiz-result-actions">

            <button
              onClick={() => startQuiz(category, difficulty)}
            >
              ↻ Retake challenge
            </button>

            <button onClick={resetQuiz}>
              Explore other quizzes
            </button>

          </div>

        </section>
      )}

      {/* BOTTOM BANNER */}

      {!category && (
        <section className="quiz-bottom-banner">

          <div>
            <span>KNOWLEDGE IS YOUR BEST DEFENCE</span>

            <h2>
              Don't just browse the internet. Understand it.
            </h2>

            <p>
              Stay alert. Stay informed. Stay protected with ELVEXA.
            </p>
          </div>

          <span className="quiz-banner-icon">🛡️</span>

        </section>
      )}

    </main>
  )
}

export default QuizHub