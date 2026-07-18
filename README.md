# Azure AI Interview Analytics Platform 🎙️☁️

An end-to-end full-stack application that simulates technical interviews, evaluates candidate responses using Natural Language Processing (NLP), and generates real-time behavioral analytics. Built with **React**, **FastAPI**, **Microsoft Azure Blob Storage**, and **TextBlob**, the platform demonstrates modern cloud-native software engineering using the **Azurite Storage Emulator** for local Azure development.

---

# 🚀 Overview

The Azure AI Interview Analytics Platform helps candidates practice technical interviews while receiving intelligent feedback on their responses.

Instead of simply presenting interview questions, the platform analyzes written responses using Natural Language Processing techniques to estimate sentiment, emotional tone, stress indicators, and response coherence.

A modern React frontend communicates with a FastAPI backend that performs AI-powered behavioral analysis and securely stores interview telemetry using Microsoft Azure Blob Storage through the Azurite emulator.

---

# 🧠 Problem Statement

Technical interview preparation often lacks objective feedback regarding communication quality, confidence, and behavioral performance.

Most interview preparation platforms focus only on asking questions without providing meaningful insights into how candidates communicate their ideas.

This platform addresses that challenge by combining NLP, behavioral analytics, REST APIs, and Azure cloud services to automatically evaluate interview responses and generate structured analytics.

---

# 🏗️ System Architecture

The application follows a cloud-native architecture consisting of four major layers:

- React + Vite Interview Dashboard
- FastAPI Backend API
- NLP & Behavioral Analytics Engine
- Microsoft Azure Blob Storage (Azurite)

<p align="center">
    <img src="docs/architecture.png" alt="Azure AI Interview Analytics Platform Architecture" width="1000"/>
</p>

---

# ⚙️ Architecture Overview

The architecture is divided into two logical environments.

## 🖥️ Local Development Layer

Responsible for processing interview sessions in real time.

Components include:

- React + Vite frontend
- FastAPI backend
- TextBlob NLP engine
- Behavioral analytics processor
- Azure Storage SDK
- Azurite Storage Emulator

The backend performs interview evaluation before securely uploading telemetry into Azure-compatible Blob Storage.

---

## ☁️ Azure Storage Layer

Interview telemetry is stored as structured JSON documents inside Azure Blob Storage.

Each completed interview session is archived as:

```text
logs/{session_id}.json
```

This architecture enables cloud-native development while supporting fully local execution through the Azurite emulator.

---

# ✨ Key Features

- AI-powered interview simulation
- Natural Language Processing (NLP)
- Sentiment analysis
- Emotional tone estimation
- Behavioral analytics
- Stress level estimation
- Response coherence scoring
- FastAPI REST APIs
- Microsoft Azure Blob Storage integration
- Azurite local cloud development
- Cloud-native application architecture
- Modern glassmorphic React interface

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- JavaScript

---

## Backend

- FastAPI
- Python
- REST APIs
- Uvicorn

---

## AI / NLP

- TextBlob
- Natural Language Processing
- Sentiment Analysis
- Behavioral Analytics

---

## Cloud

- Microsoft Azure Blob Storage
- Azure Storage SDK for Python
- Azurite Storage Emulator

---

# 🧠 How It Works (ELI5)

Imagine practicing with a virtual interviewer.

You answer an interview question through the web interface.

The platform analyzes your response using Natural Language Processing to understand whether your answer sounds confident, neutral, or uncertain. It estimates emotional tone, speaking behavior, and response quality before securely saving the interview session into Azure Blob Storage.

Finally, the generated interview analytics are displayed instantly on the dashboard.

---

# ⚙️ Technical Pipeline

```text
                Candidate Response
                         │
                         ▼
          React Interview Dashboard
                         │
                         ▼
             FastAPI REST Backend
                         │
                         ▼
      NLP & Behavioral Analytics Engine
          (TextBlob + Heuristics)
                         │
                         ▼
      Interview Performance Evaluation
                         │
                         ▼
 Azure Blob Storage (Azurite Emulator)
                         │
                         ▼
    Persistent Interview Telemetry Logs
```

---

# 📁 Project Structure

```text
Azure-AI-Interview-Analytics/

├── assets/
│   ├── Dashboard.png
│   └── backend-terminal.png
│
├── backend/
│   ├── server.py
│   └── requirements.txt
│
├── docs/
│   └── architecture.png
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── ...
│
├── screenshots/
│
├── README.md
├── LICENSE
└── .gitignore
```

---

# 🚀 Getting Started

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm
- Microsoft Azurite
- Azure Storage SDK for Python

---

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/azure-ai-interview-analytics.git

cd azure-ai-interview-analytics
```

---

## Backend Setup

```bash
cd backend

pip install -r requirements.txt

python server.py
```

The FastAPI backend will start on:

```
http://localhost:8000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Open:

```
http://localhost:5173
```

---

## Start Azurite

Launch the Azurite Storage Emulator before running the backend.

```bash
azurite
```

The backend automatically creates the required Blob Storage container and uploads interview telemetry as JSON documents.

---

# 📸 Screenshots

## 🖥️ AI Interview Dashboard

Modern React interface for conducting AI-powered interview simulations.

<p align="center">
<img src="assets/dashboard.png" width="1000"/>
</p>

---

## ⚙️ FastAPI Backend

FastAPI backend processing interview requests, NLP analytics, and Azure Blob Storage operations.

<p align="center">
<img src="assets/backend-terminal.png" width="1000"/>
</p>

---

# 🔮 Future Improvements

- Voice recording support
- Speech-to-Text transcription
- Resume upload
- Azure OpenAI integration
- GPT-powered interview evaluation
- Historical interview analytics dashboard
- User authentication
- Azure Cosmos DB integration
- Interview performance trend visualization
- Azure App Service deployment
- Multi-user interview sessions

---

# 🎯 Learning Outcomes

This project demonstrates practical experience with:

- Full-Stack Web Development
- Cloud-Native Application Development
- Microsoft Azure Services
- REST API Design
- FastAPI
- React
- Azure Blob Storage
- Natural Language Processing
- Behavioral Analytics
- Modern Software Architecture

---

# 📚 References

- Microsoft Azure Blob Storage Documentation
- Azure SDK for Python Documentation
- Azurite Storage Emulator
- FastAPI Documentation
- React Documentation
- TextBlob Documentation
