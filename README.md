# 🤖 Tina AI

> Tina AI is an intelligent AI-powered virtual assistant designed to provide conversational assistance, manage conversations, process uploaded files, and interact with users through a modern chat interface.

## 🚀 Live Demo

### 🌐 Live Website

**[Visit Tina AI → ADD YOUR LIVE WEBSITE LINK HERE]**

### ⚙️ Backend API

**[Backend API → ADD YOUR BACKEND LIVE LINK HERE]**

### 🎥 Demo Video

**[Watch Demo → ADD YOUR DEMO VIDEO LINK HERE]**

---

## 📖 About The Project

**Tina AI** is a full-stack AI virtual assistant and conversational platform built to provide users with an interactive AI chat experience.

The application allows users to communicate with AI, maintain their conversation history, create multiple conversations, upload images and PDF files, and receive AI-powered responses.

The project focuses on combining **Generative AI, full-stack development, file processing, cloud storage, and persistent conversation management** into a single application.

---

## ✨ Features

### 🤖 AI Assistant

* AI-powered conversational assistant
* Natural language interaction
* Context-aware conversations
* Intelligent AI responses
* Gemini AI integration
* Support for multiple AI/LLM providers
* AI fallback architecture

### 💬 Chat System

* Create conversations
* Save messages
* Retrieve conversation history
* Update conversations
* Continue previous conversations
* Organized chat history
* Real-time-style conversational experience

### 📁 File Upload

* Upload images
* Upload PDF documents
* Process uploaded files
* Cloud-based file storage
* Use uploaded information during conversations

### ☁️ Cloud Storage

* Cloudinary integration
* Image and file management
* Secure cloud-based asset storage

### 👤 User Management

* User authentication
* Protected user resources
* User-specific conversations
* Persistent user data

### 💳 Credit System

* AI usage credits
* Credit-based AI interactions
* Premium functionality
* Payment integration
* Razorpay integration

---

## 🧠 AI Architecture

Tina AI is designed with an AI provider fallback approach.

```text id="6zj5qk"
                    User
                     │
                     ▼
              Tina AI Frontend
                     │
                     ▼
              Backend API
                     │
                     ▼
              AI Service
                     │
          ┌──────────┴──────────┐
          │                     │
          ▼                     ▼
      Primary LLM          Fallback LLM
          │                     │
          └──────────┬──────────┘
                     │
                     ▼
              AI Response
                     │
                     ▼
                  User
```

If the primary AI provider cannot process a request, the architecture can fall back to another configured provider.

---

## 💬 Conversation Architecture

```text id="k6t1c2"
User
 │
 ▼
Create Conversation
 │
 ▼
Send Message
 │
 ▼
AI Processing
 │
 ▼
Generate Response
 │
 ├── Save User Message
 │
 └── Save AI Response
 │
 ▼
MongoDB
 │
 └── Conversation History
```

---

## 📂 Project Structure

```text id="0a7f2s"
Tina-AI/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
├── README.md
└── .gitignore
```

> Update the folder names above if your actual Tina AI structure is different.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* Vite
* Tailwind CSS
* React Router

### Backend

* Node.js
* Express.js
* REST APIs

### Database

* MongoDB
* Mongoose

### AI

* Gemini AI
* Generative AI
* LLM APIs
* Multi-LLM fallback architecture

### Authentication

* JWT
* HTTP-only Cookies
* Protected Routes

### File & Cloud Services

* Cloudinary
* PDF processing
* Image processing

### Payments

* Razorpay
* Credit-based usage system

### Development

* Git
* GitHub
* Docker
* REST APIs

---

## 🔄 How Tina AI Works

```text id="r2q0bf"
User enters a message
        │
        ▼
Frontend sends request
        │
        ▼
Backend validates request
        │
        ▼
Check user / credits
        │
        ▼
AI Service processes message
        │
        ▼
Gemini / LLM generates response
        │
        ▼
Save conversation
        │
        ▼
Return response to frontend
        │
        ▼
Display AI response
```

---

## 📎 File Processing

Tina AI also supports conversations involving uploaded files.

```text id="h5b8eu"
User uploads image / PDF
          │
          ▼
       Backend
          │
          ▼
    File Processing
          │
          ▼
      Cloudinary
          │
          ▼
 AI analyzes available content
          │
          ▼
    Response generated
```

This allows users to interact with the AI while providing additional context through uploaded files.

---

## ⚙️ Environment Variables

Create a `.env` file in the backend directory.

```env id="a8f3sx"
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

> Never commit `.env` files or expose API keys, database credentials, JWT secrets, or payment credentials.

---

## 📥 Installation

Clone the repository:

```bash id="1e8r2v"
git clone https://github.com/YOUR_USERNAME/YOUR_TINA_AI_REPOSITORY.git
```

Move into the project:

```bash id="u3c6h1"
cd Tina-AI
```

Install frontend dependencies:

```bash id="pl7x8q"
cd frontend
npm install
```

Install backend dependencies:

```bash id="q9f4wv"
cd ../backend
npm install
```

Configure your environment variables.

Start the backend:

```bash id="j6v4zm"
npm run dev
```

Start the frontend in another terminal:

```bash id="e5y7qn"
cd frontend
npm run dev
```

---

## 🎯 Key Highlights

* 🤖 AI-powered virtual assistant
* 💬 Persistent conversations
* 🧠 Gemini AI integration
* 🔄 Multi-LLM fallback architecture
* 📁 Image and PDF uploads
* ☁️ Cloudinary integration
* 💳 Credit-based AI usage
* 💰 Razorpay payment integration
* 🔐 Secure authentication
* 🗄️ MongoDB conversation storage
* ⚡ MERN-based architecture

---

## 🎓 What I Learned

Building Tina AI helped me gain practical experience in:

* Integrating Generative AI APIs
* Building conversational AI applications
* Managing persistent AI conversations
* Designing chat and message architectures
* Implementing multi-LLM fallback systems
* Processing images and PDF files
* Integrating Cloudinary
* Implementing authentication and authorization
* Building credit-based AI systems
* Integrating payment gateways
* Designing scalable Node.js APIs
* Connecting AI services with full-stack applications

---

## 🔮 Future Improvements

* Voice-based conversations
* Speech-to-text
* Text-to-speech
* Advanced RAG integration
* More AI providers
* Streaming AI responses
* Improved document understanding
* AI-generated summaries
* Conversation export
* Custom AI personalities
* Agent-based task execution
* More advanced multimodal capabilities

---

## 👨‍💻 Author

### Keshvi Solanki

Full Stack Developer focused on building modern web applications and AI-powered products.

**GitHub:** https://virtual-assistant-kesh.onrender.com/

---

## ⭐ Support

If you find Tina AI useful or interesting, consider giving the repository a ⭐ on GitHub.

Your support helps improve the project and motivates further development.
