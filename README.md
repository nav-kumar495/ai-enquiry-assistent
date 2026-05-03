# AI Enquiry Assistant (Web + WhatsApp)

##  Overview
This project is an AI-powered enquiry assistant designed for training institutes. It handles user queries, generates responses using AI, and captures leads automatically.

##  Features
- AI-based responses using Gemini API
- WhatsApp integration using Twilio
- Web chat interface (React + Material UI)
- Automated lead capture (Name, Phone, Interest)
- MongoDB database storage

##  Workflow
User → Backend → AI Processing → Response → Lead Storage

## Tech Stack
- Frontend: React, Material UI
- Backend: Node.js, Express
- Database: MongoDB
- AI: Google Gemini API
- Messaging: Twilio WhatsApp API

##  WhatsApp Integration
Users can interact with the assistant via WhatsApp using Twilio Sandbox.

## 📁 Project Structure
/backend
/frontend-react

##  How to Run

### Backend
cd backend
npm install
node server.js

### Frontend
cd frontend-react
npm install
npm start

### Start ngrok
ngrok http 5000

##  Environment Variables
Create `.env` in backend:

GEMINI_API_KEY=your_api_key  
MONGO_URI=your_mongo_uri  

##  Future Improvements
- Admin dashboard
- Advanced intent detection
- CRM integration

## 👨‍💻 Author
Navneet Kumar
