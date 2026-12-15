# ELVEXA
### Unmask Threats. Empower People.

**ELVEXA** is a full-stack cybersecurity awareness platform designed to help people recognize, understand, and protect themselves against digital threats.

Through interactive learning modules, cybersecurity quizzes, and URL risk analysis, ELVEXA makes digital safety more accessible and practical.

---

## ✨ Key Features

### 🛡️ Cybersecurity Awareness
- **Phishing Awareness:** Understand phishing techniques, warning signs, and prevention strategies.
- **Digital Arrest Scams:** Learn how scammers use intimidation and impersonation to manipulate victims.
- **Malicious Applications:** Explore malware threats, dangerous permissions, and application safety.

### 🔍 URL Safety Checker
- Analyzes URL structures for suspicious characteristics.
- Identifies potentially risky indicators.
- Generates risk scores and security recommendations.
- Uses rule-based heuristic analysis.

### 🧠 Interactive Quiz Hub
- Multiple cybersecurity categories.
- Beginner, Intermediate, and Advanced difficulty levels.
- Instant feedback and score tracking.
- Quiz history saved for authenticated users.

### 👤 User Authentication
- User registration and login.
- Password hashing.
- JWT-based authentication.
- Protected user endpoints.

### 📊 Personalized Dashboard
- Quiz performance statistics.
- Average scores.
- Recent quiz activity.
- Category-wise performance.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI |
| Database | SQLite |
| ORM | SQLAlchemy |
| Validation | Pydantic |
| Authentication | JWT |
| Testing | Pytest, HTTPX |
| Version Control | Git, GitHub |

---

## 📁 Project Structure

```text
ELVEXA/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── tests/
│   ├── .env.example
│   ├── .gitignore
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   │
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/hema-rathod/ELVEXA.git
cd ELVEXA
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\Activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create your environment file:

```powershell
Copy-Item .env.example .env
```

Generate a secure secret key:

```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

Copy the generated key into your `.env` file as `SECRET_KEY`.

Start the backend:

```bash
python -m uvicorn app.main:app --reload
```

Backend:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend:

`http://localhost:5173`

---

## 🔗 API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/users/me` | Retrieve authenticated user |
| GET | `/users/dashboard` | Retrieve dashboard information |
| POST | `/quizzes/attempts` | Save quiz results |
| GET | `/quizzes/history` | Retrieve quiz history |
| GET | `/quizzes/stats` | Retrieve quiz statistics |
| POST | `/url-checker/analyze` | Analyze a submitted URL |
| GET | `/health` | Check API health |

---

## 🔐 Security Considerations

- Passwords are stored as hashes.
- JWT authentication protects user-specific endpoints.
- Environment variables are used for sensitive configuration.
- Database files, virtual environments, and dependency folders are excluded from version control.
- CORS is configured for the frontend application.

**URL Checker limitation:** URL analysis currently uses local heuristic rules. It does not visit submitted websites or query a live threat-intelligence database. Its results are indicators, not guarantees that a URL is safe or malicious.

---

## 🚧 Future Enhancements

- Live threat-intelligence integration.
- Advanced phishing URL detection.
- Expanded cybersecurity learning modules.
- Enhanced analytics and progress tracking.
- Production deployment and monitoring.

---

## 🎯 Project Mission

To make cybersecurity awareness understandable, accessible, and actionable.

**Recognize the threat. Understand the risk. Stay protected.**

---

## 👩‍💻 Project

**ELVEXA — Unmask Threats. Empower People.**

GitHub Repository: https://github.com/hema-rathod/ELVEXA