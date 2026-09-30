# 🤖 SigmaGPT – AI Chat Application

SigmaGPT is a full-stack AI chat application that allows users to interact with an AI assistant through a modern conversational interface. Conversations are organized into threads and stored for persistent access.

## ✨ Features

* 🤖 AI-powered conversations
* 💬 Real-time chat interface
* 🧵 Conversation threads
* 💾 Persistent chat history
* 🔐 User authentication
* 📚 Multiple conversation management
* ⚡ REST API backend
* 📱 Responsive React interface
* 🔄 Context-based state management

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* Vite
* Context API
* CSS

### Backend

* Node.js
* Express.js
* REST APIs

### Database

* MongoDB
* Mongoose

### AI

* OpenAI API

### Tools

* Git & GitHub
* VS Code
* Postman

## 🔄 Application Flow

```text
User
  │
  ▼
React Frontend
  │
  ▼
Express REST API
  │
  ├── Authentication
  ├── Chat Processing
  └── Thread Management
  │
  ▼
OpenAI API
  │
  ▼
AI Response
  │
  ▼
MongoDB
  │
  └── Conversation History
```

## 📁 Project Structure

```text
SigmaGPT/
├── frontend/
│   ├── src/
│   ├── components/
│   ├── context/
│   └── App.jsx
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd SigmaGPT
```

### 2. Install dependencies

Frontend:

```bash
cd frontend
npm install
```

Backend:

```bash
cd ../backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
```

### 4. Start the backend

```bash
npm run dev
```

### 5. Start the frontend

```bash
npm run dev
```

## 🧠 Key Learning Outcomes

* Integrated OpenAI API into a full-stack application
* Built a conversational AI interface
* Implemented persistent conversation storage
* Created thread-based chat management
* Used React Context API for application state
* Designed REST APIs using Express.js
* Connected Node.js with MongoDB
* Practiced full-stack application architecture

## 🔮 Future Improvements

* Streaming AI responses
* Voice-based conversations
* Chat export
* Conversation search
* Markdown and code highlighting
* AI model selection
* Improved error handling

## 👨‍💻 Author

**Aditya Singh**

* GitHub: [AdityaSingh-max](https://github.com/AdityaSingh-max)
* LinkedIn: [Aditya Singh](https://www.linkedin.com/in/aditya-singh-844173370/)

⭐ If you find SigmaGPT useful, consider giving the repository a star!
