# Quick Start Guide

## 🎯 What This App Does

A simple full-stack web application that:
- Displays a welcome message from the server
- Shows how many times the website has been visited
- Features a beautiful, responsive UI with gradients
- Supports Apache reverse proxy for production deployment

## 🚀 Running the App (3 Simple Steps)

### Option 1: Use the start script (Recommended)
```bash
./start-dev.sh
```

### Option 2: Manual start (2 terminals)

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

## 🌐 Access the App

Once both servers are running:
- Open your browser to: **http://localhost:5173**
- Click the "Refresh Count" button to increment the visit counter

## 🔧 Tech Stack

- **Frontend**: React 18 + Vite 5
- **Backend**: Express.js + Node.js
- **Styling**: CSS with gradients
- **Deployment**: Apache reverse proxy ready

## 📦 Project Files

```
hackathon-test-deploz/
├── backend/              ← Express server (port 3001)
├── frontend/             ← React app (port 5173)
├── apache-config.conf    ← Apache configuration
└── README.md            ← Full documentation
```

## 🎨 Features

✅ Real-time visit counter  
✅ Beautiful gradient UI  
✅ Responsive design  
✅ API endpoint at `/api/visit`  
✅ Health check at `/api/health`  
✅ Apache reverse proxy support  
✅ Easy development setup  

## 🐛 Troubleshooting

**Can't connect to backend?**
- Make sure backend is running (check Terminal 1)
- Backend should show: "Backend server running on port 3001"

**Frontend not loading?**
- Make sure frontend is running (check Terminal 2)
- Open http://localhost:5173 in your browser

**Need to reset visit count?**
- Just restart the backend server

## 📖 Full Documentation

See `README.md` for complete documentation including:
- Apache reverse proxy setup
- Production deployment
- Environment variables
- API documentation
- Customization guide

## 🎉 That's It!

Your visit counter app is ready to go. Every time you click "Refresh Count", the number will increase!
