# 🤖 AI-CodeReview

> An intelligent code analysis and explanation tool powered by AI — paste your code, get instant insights.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

---

## ✨ Features

- 🔍 **AI-Powered Code Analysis** — Understands your code and explains it in simple terms
- 🐛 **Bug Detection** — Identifies potential errors and issues
- 💡 **Smart Suggestions** — Recommends improvements and best practices
- ⚡ **Fast & Lightweight** — Clean UI with instant results
- 🌐 **Multi-Language Support** — Works with JavaScript, Python, Java, C++, and more

---

## 📸 Screenshot

![AI-CodeReview Screenshot](./assets/demo.png)

![AI-CodeReview Screenshot](./assets/demo-1.png)

---

## 🗂️ Project Structure

```
AI-CodeReview/
├── backend/          # Node.js server & API routes
│   ├── .env.example  # Environment variable template
│   └── ...
├── frontend/         # HTML, CSS, JavaScript UI
│   └── ...
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/krishnacodes17/AI-CodeReview.git
cd AI-CodeReview
```

**2. Setup Backend**
```bash
cd backend
npm install
```

**3. Configure Environment Variables**
```bash
cp .env.example .env
```
Open `.env` and add your API key:
```
API_KEY=your_api_key_here
PORT=5000
```

**4. Start the Backend Server**
```bash
npm start
```

**5. Open Frontend**

Open `frontend/index.html` in your browser, or use Live Server in VS Code.

---

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `API_KEY` | Your AI service API key | ✅ Yes |
| `PORT` | Backend server port (default: 5000) | ❌ Optional |

> ⚠️ **Never commit your `.env` file!** It is already added to `.gitignore`.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| AI Engine | OpenAI / Claude API |

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---


## 👨‍💻 Author

**Krishna** — [@krishnacodes17](https://github.com/krishnacodes17)

---

> ⭐ If you found this project helpful, please give it a star!