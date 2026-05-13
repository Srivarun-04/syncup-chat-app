# SyncUp - Real-time Chat Application

<div align="center">


*A secure, real-time messaging platform built with the MERN stack*


</div>

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Screenshots](#-screenshots)
- [Installation](#-installation)
- [Environment Setup](#-environment-setup)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Future Improvements](#-future-improvements)


## ✨ Features

### Core Functionality
- **Real-time Messaging**: Instant message delivery using Socket.io
- **Secure Authentication**: JWT-based user authentication with password hashing
- **Message Encryption**: AES-256-GCM encryption for message storage
- **Image Sharing**: Cloud-based image upload and sharing capabilities
- **User Presence**: Online/offline status indicators
- **Responsive Design**: Modern UI that works across all devices

### User Experience
- **Intuitive Interface**: Clean, modern chat interface inspired by popular messaging apps
- **Contact Management**: Easy contact discovery and management
- **Message History**: Persistent chat history with proper scrolling
- **Welcome Emails**: Automated welcome emails for new users
- **Rate Limiting**: API protection against abuse

### Technical Features
- **RESTful API**: Well-structured backend API with Express.js
- **State Management**: Efficient client-side state with Zustand
- **Database Integration**: MongoDB with Mongoose ODM
- **File Upload**: Cloudinary integration for media handling
- **Error Handling**: Comprehensive error handling and logging

## 🛠 Tech Stack

### Frontend
- **React** - UI library for building user interfaces
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind CSS
- **Zustand** - Lightweight state management
- **Socket.io Client** - Real-time communication
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Notification system

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.io** - Real-time bidirectional communication
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Cloudinary** - Cloud-based image management
- **Resend** - Email service
- **Arcjet** - API rate limiting and security

### DevOps & Tools
- **Vite** - Fast build tool and dev server
- **ESLint** - Code linting
- **Git** - Version control
- **npm** - Package management

## 🏗 Architecture

### System Overview

SyncUp follows a modern MERN stack architecture with real-time capabilities:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React App     │    │   Express API   │    │   MongoDB       │
│   (Frontend)    │◄──►│   (Backend)     │◄──►│   (Database)    │
│                 │    │                 │    │                 │
│ • UI Components │    │ • REST Routes   │    │ • Users         │
│ • State Mgmt    │    │ • Auth Middleware│    │ • Messages      │
│ • Real-time     │    │ • Socket.io     │    │ • Sessions      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
       │                       │                       │
       └───────────────────────┼───────────────────────┘
                               │
                    ┌─────────────────┐
                    │   Socket.io     │
                    │   (Real-time)   │
                    └─────────────────┘
```

### Data Flow

1. **Authentication**: User logs in → JWT token issued → Stored in cookies
2. **Real-time Connection**: Socket.io establishes WebSocket connection
3. **Message Sending**: Message encrypted → Stored in DB → Emitted to recipient
4. **Message Receiving**: Message decrypted → Displayed in real-time

### Security Measures

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Message Encryption**: AES-256-GCM for stored messages
- **Rate Limiting**: Arcjet protection against abuse
- **Input Validation**: Server-side validation for all inputs

## 📸 Screenshots

### Login Page
*\screenshots\Login.png*

### Sign-in Page
*\screenshots\SignIn.png*

### Chat Interface
*\screenshots\interaction.png*



## 🚀 Installation

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Clone the Repository

```bash
git clone https://github.com/yourusername/syncup.git
cd syncup
```

### Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
npm run install-backend

# Install frontend dependencies
npm run install-frontend
```

### Environment Setup

Create `.env` files in both `backend/` and `frontend/` directories.

## 🔧 Environment Setup

### Backend Configuration (`backend/.env`)

```bash
# Server Configuration
PORT=3000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/syncup

# Authentication
JWT_SECRET=your_super_secure_jwt_secret_here

# Email Service (Resend)
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=noreply@yourdomain.com
EMAIL_FROM_NAME=SyncUp

# Client URL
CLIENT_URL=http://localhost:5173

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Security (Arcjet)
ARCJET_KEY=your_arcjet_key
ARCJET_ENV=development

# Message Encryption
MESSAGE_ENCRYPTION_KEY=your_32_character_encryption_key
```

### Frontend Configuration (`frontend/.env`)

```bash
VITE_API_URL=http://localhost:3000
```

### Getting API Keys

1. **MongoDB**: Set up a MongoDB Atlas cluster or local MongoDB instance
2. **JWT Secret**: Generate a secure random string (32+ characters)
3. **Resend**: Sign up at [resend.com](https://resend.com) for email service
4. **Cloudinary**: Create account at [cloudinary.com](https://cloudinary.com) for image uploads
5. **Arcjet**: Get API key from [arcjet.com](https://arcjet.com) for rate limiting

## 💻 Usage

### Development

```bash
# Start backend server
npm run dev-backend

# Start frontend development server
npm run dev-frontend

# Or run both simultaneously (if configured)
npm run dev
```

### Production Build

```bash
# Build frontend
npm run build-frontend

# Start production server
npm start
```

### Accessing the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## 📁 Project Structure

```
syncup/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── message.controller.js
│   │   ├── lib/
│   │   │   ├── db.js
│   │   │   ├── env.js
│   │   │   ├── resend.js
│   │   │   ├── socket.js
│   │   │   └── encryption.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── arcjet.middleware.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Message.js
│   │   ├── routes/
│   │   │   ├── auth.route.js
│   │   │   └── message.route.js
│   │   ├── emails/
│   │   │   ├── emailHandlers.js
│   │   │   └── emailTemplates.js
│   │   └── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   ├── Chat/
│   │   │   └── UI/
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── SignUpPage.jsx
│   │   │   └── ChatPage.jsx
│   │   ├── store/
│   │   │   ├── useAuthStore.js
│   │   │   └── useChatStore.js
│   │   ├── lib/
│   │   │   └── axios.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── .env
├── package.json
├── README.md
└── .gitignore
```

## 📚 API Documentation

### Authentication Endpoints

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `PUT /api/auth/update-profile` - Update user profile

### Message Endpoints

- `GET /api/messages/users` - Get user contacts
- `GET /api/messages/:userId` - Get messages with specific user
- `POST /api/messages/send/:userId` - Send message to user

### Real-time Events

- `connection` - Socket connection established
- `disconnect` - Socket disconnection
- `message` - New message received
- `typing` - User typing indicator

## 🚀 Deployment

### Backend Deployment

1. **Environment Variables**: Set production environment variables
2. **Database**: Use MongoDB Atlas for production database
3. **Build**: Ensure all dependencies are installed
4. **Start**: Use `npm start` for production

### Frontend Deployment

1. **Build**: Run `npm run build` in frontend directory
2. **Static Hosting**: Deploy `dist/` folder to Vercel, Netlify, or similar
3. **Environment**: Set `VITE_API_URL` to production backend URL

### Recommended Deployment Platforms

- **Backend**: Railway, Render, or Heroku
- **Frontend**: Vercel or Netlify
- **Database**: MongoDB Atlas



## 🔮 Future Improvements

### Planned Features
- [ ] Group chat functionality
- [ ] Message reactions and replies
- [ ] File sharing beyond images
- [ ] Push notifications
- [ ] Message search functionality
- [ ] Dark/light theme toggle
- [ ] Message encryption end-to-end
- [ ] Voice messages


### Technical Enhancements
- [ ] Unit and integration tests
- [ ] Performance optimization
- [ ] Advanced rate limiting
- [ ] Message backup and export




## 🙏 Acknowledgments

- [Socket.io](https://socket.io/) for real-time communication
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [DaisyUI](https://daisyui.com/) for UI components
- [MongoDB](https://www.mongodb.com/) for database
- [Cloudinary](https://cloudinary.com/) for media management

---

<div align="center">

**Built with ❤️ using the MERN stack**

⭐ Star this repo if you found it helpful!

[Back to top](#syncup---real-time-chat-application)

</div>

## 🔧 Run the Backend

```bash
cd backend
npm install
npm run dev
```

## 💻 Run the Frontend

```bash
cd frontend
npm install
npm run dev
```
